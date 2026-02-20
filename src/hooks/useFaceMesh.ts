"use client";
/**
 * useFaceMesh
 * -----------
 * Loads MediaPipe Face Mesh from CDN (to avoid bundling the heavy WASM),
 * attaches it to a video element and emits smoothed face landmark data
 * on every animation frame.
 *
 * Why MediaPipe Face Mesh instead of TF face-landmarks?
 *  - Ships <4 KB JS (WASM loaded lazily from CDN)
 *  - ~60 fps on modern hardware
 *  - 478 landmarks including iris (refineLandmarks=true)
 *  - No separate model download step
 */

import { useEffect, useRef, useCallback } from "react";
import { LandmarkFilter, extractFaceData } from "@/lib/faceTracker";
import type { FaceData } from "@/types/tryon";

type OnFaceCallback = (data: FaceData | null) => void;

export function useFaceMesh(
  videoRef: React.RefObject<HTMLVideoElement | null>,
  canvasRef: React.RefObject<HTMLCanvasElement | null>,
  onFace: OnFaceCallback,
  enabled: boolean
) {
  const faceMeshRef = useRef<unknown>(null);
  const rafRef = useRef<number>(0);
  const runningRef = useRef(false);
  // Stable EMA filters — created once per hook mount
  const filters = useRef({
    left: new LandmarkFilter(),
    right: new LandmarkFilter(),
  });
  // Keep latest callback in a ref so the RAF loop doesn't need to re-capture
  const onFaceRef = useRef(onFace);
  useEffect(() => { onFaceRef.current = onFace; }, [onFace]);

  const processFrame = useCallback(async () => {
    if (!runningRef.current) return;
    const video = videoRef.current;
    const fm = faceMeshRef.current as {
      send: (args: { image: HTMLVideoElement }) => Promise<void>;
    } | null;

    if (fm && video && video.readyState >= 2) {
      await fm.send({ image: video });
    }

    rafRef.current = requestAnimationFrame(processFrame);
  }, [videoRef]);

  useEffect(() => {
    if (!enabled) return;

    let cancelled = false;

    const init = async () => {
      // Dynamically load MediaPipe from CDN to keep bundle size small
      await loadMediaPipeScript();
      if (cancelled) return;

      const win = window as unknown as {
        FaceMesh: new (opts: { locateFile: (f: string) => string }) => {
          setOptions: (opts: Record<string, unknown>) => void;
          onResults: (cb: (res: unknown) => void) => void;
          send: (args: { image: HTMLVideoElement }) => Promise<void>;
          close: () => void;
        };
      };

      const FaceMesh = win.FaceMesh;
      if (!FaceMesh) {
        console.error("[useFaceMesh] FaceMesh not available after script load");
        return;
      }

      const fm = new FaceMesh({
        locateFile: (file: string) =>
          `https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh@0.4.1633559619/${file}`,
      });

      fm.setOptions({
        maxNumFaces: 1,
        refineLandmarks: true,
        minDetectionConfidence: 0.5,
        minTrackingConfidence: 0.5,
      });

      fm.onResults((results: unknown) => {
        const res = results as {
          multiFaceLandmarks?: Array<Array<{ x: number; y: number; z: number }>>;
        };
        const canvas = canvasRef.current;
        if (!canvas) return;

        if (res.multiFaceLandmarks && res.multiFaceLandmarks.length > 0) {
          const faceData = extractFaceData(
            res.multiFaceLandmarks[0],
            canvas.width,
            canvas.height,
            filters.current
          );
          onFaceRef.current(faceData);
        } else {
          onFaceRef.current(null);
        }
      });

      faceMeshRef.current = fm;
      runningRef.current = true;
      processFrame();
    };

    init();

    return () => {
      cancelled = true;
      runningRef.current = false;
      cancelAnimationFrame(rafRef.current);
      const fm = faceMeshRef.current as { close?: () => void } | null;
      if (fm?.close) fm.close();
      faceMeshRef.current = null;
      filters.current.left.reset();
      filters.current.right.reset();
    };
  }, [enabled, processFrame, canvasRef]);
}

// ─── Script loader ────────────────────────────────────────────────────────

let scriptPromise: Promise<void> | null = null;

function loadMediaPipeScript(): Promise<void> {
  if (scriptPromise) return scriptPromise;

  scriptPromise = new Promise<void>((resolve, reject) => {
    // Camera utils script (required by face_mesh)
    const cameraUtilsId = "mediapipe-camera-utils";
    const faceMeshId = "mediapipe-face-mesh";

    const loadScript = (id: string, src: string): Promise<void> =>
      new Promise((res, rej) => {
        if (document.getElementById(id)) { res(); return; }
        const s = document.createElement("script");
        s.id = id;
        s.src = src;
        s.crossOrigin = "anonymous";
        s.onload = () => res();
        s.onerror = () => rej(new Error(`Failed to load ${src}`));
        document.head.appendChild(s);
      });

    loadScript(
      cameraUtilsId,
      "https://cdn.jsdelivr.net/npm/@mediapipe/camera_utils/camera_utils.js"
    )
      .then(() =>
        loadScript(
          faceMeshId,
          "https://cdn.jsdelivr.net/npm/@mediapipe/face_mesh/face_mesh.js"
        )
      )
      .then(resolve)
      .catch(reject);
  });

  return scriptPromise;
}
