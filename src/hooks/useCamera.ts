"use client";

import { useState, useRef, useCallback } from "react";
import type { CameraFacing } from "@/types/tryon";

export interface UseCameraReturn {
  stream: MediaStream | null;
  error: string | null;
  facing: CameraFacing;
  isLoading: boolean;
  startCamera: (facing?: CameraFacing) => Promise<boolean>;
  stopCamera: () => void;
  switchCamera: () => void;
  hasBothCameras: boolean;
}

export function useCamera(): UseCameraReturn {
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [facing, setFacing] = useState<CameraFacing>("user");
  const [isLoading, setIsLoading] = useState(false);
  const [hasBothCameras, setHasBothCameras] = useState(false);
  const streamRef = useRef<MediaStream | null>(null);

  const stopCamera = useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
    setStream(null);
  }, []);

  const startCamera = useCallback(
    async (desiredFacing: CameraFacing = "user"): Promise<boolean> => {
      setIsLoading(true);
      setError(null);

      // Stop any existing stream first
      streamRef.current?.getTracks().forEach((t) => t.stop());

      try {
        const constraints: MediaStreamConstraints = {
          video: {
            facingMode: desiredFacing,
            width: { ideal: 1280 },
            height: { ideal: 720 },
          },
          audio: false,
        };

        const newStream = await navigator.mediaDevices.getUserMedia(constraints);
        streamRef.current = newStream;
        setStream(newStream);
        setFacing(desiredFacing);

        // Detect if both cameras exist (for the switch button)
        try {
          const devices = await navigator.mediaDevices.enumerateDevices();
          const videoInputs = devices.filter((d) => d.kind === "videoinput");
          setHasBothCameras(videoInputs.length > 1);
        } catch {
          // enumerateDevices may fail — ignore
        }

        setIsLoading(false);
        return true;
      } catch (err) {
        const e = err as DOMException;
        if (e.name === "NotAllowedError" || e.name === "PermissionDeniedError") {
          setError("permission_denied");
        } else if (
          e.name === "NotFoundError" ||
          e.name === "DevicesNotFoundError"
        ) {
          setError("no_camera");
        } else if (e.name === "NotReadableError") {
          setError("camera_in_use");
        } else {
          setError("unknown");
        }
        setIsLoading(false);
        return false;
      }
    },
    []
  );

  const switchCamera = useCallback(() => {
    const next: CameraFacing = facing === "user" ? "environment" : "user";
    startCamera(next);
  }, [facing, startCamera]);

  return {
    stream,
    error,
    facing,
    isLoading,
    startCamera,
    stopCamera,
    switchCamera,
    hasBothCameras,
  };
}
