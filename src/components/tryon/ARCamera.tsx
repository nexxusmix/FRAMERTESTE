"use client";

import {
  useRef,
  useEffect,
  useState,
  useCallback,
  useTransition,
} from "react";
import Image from "next/image";
import {
  FlipHorizontal,
  SwitchCamera,
  Camera as CameraIcon,
  Download,
  Loader2,
  Info,
} from "lucide-react";
import { useFaceMesh } from "@/hooks/useFaceMesh";
import { useCamera } from "@/hooks/useCamera";
import { renderGlassesOnCanvas } from "@/lib/faceTracker";
import { TryOnModal } from "./TryOnModal";
import { GlassesSelector } from "./GlassesSelector";
import { GLASSES_PRODUCTS } from "@/lib/products";
import type { FaceData, GlassesProduct, TryonConfig } from "@/types/tryon";

// ─── Adjustable config (can be overridden per product via sliders) ─────────
const SLIDER_DEFAULTS = {
  scaleFactor: 0, // delta over product default
  offsetY: 0,
  tiltCorrection: 0,
};

export function ARCamera() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const photoCanvasRef = useRef<HTMLCanvasElement>(null);
  const glassesImgRef = useRef<HTMLImageElement | null>(null);
  const latestFaceRef = useRef<FaceData | null>(null);
  const animRef = useRef<number>(0);
  const [, startTransition] = useTransition();

  // ── Product & config state ──────────────────────────────────────────────
  const [selectedProduct, setSelectedProduct] =
    useState<GlassesProduct>(GLASSES_PRODUCTS[0]);
  const [products] = useState<GlassesProduct[]>(GLASSES_PRODUCTS);
  const [sliders, setSliders] = useState(SLIDER_DEFAULTS);
  const [showControls, setShowControls] = useState(false);

  // ── Camera ─────────────────────────────────────────────────────────────
  const { stream, error: camError, facing, startCamera, stopCamera, switchCamera, hasBothCameras } =
    useCamera();
  const [mirrored, setMirrored] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [modalError, setModalError] = useState<
    "permission_denied" | "no_camera" | "camera_in_use" | "unknown" | null
  >(null);

  // ── Face detection status ───────────────────────────────────────────────
  const [faceStatus, setFaceStatus] = useState<
    "loading" | "scanning" | "detected" | "lost"
  >("loading");
  const faceDetectedAt = useRef<number>(0);

  // ── Photo mode ─────────────────────────────────────────────────────────
  const [photoDataUrl, setPhotoDataUrl] = useState<string | null>(null);
  const [photoMode, setPhotoMode] = useState(false);

  // ─── Init camera on mount ────────────────────────────────────────────
  useEffect(() => {
    (async () => {
      const ok = await startCamera("user");
      if (!ok) {
        const err = camError as typeof modalError;
        setModalError(err ?? "unknown");
        setShowModal(true);
      } else {
        setShowModal(false);
        setFaceStatus("scanning");
      }
    })();
    return () => stopCamera();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Reflect camera errors that arrive after mount
  useEffect(() => {
    if (camError) {
      setModalError(camError as typeof modalError);
      setShowModal(true);
    }
  }, [camError]);

  // Attach stream to video element
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !stream) return;
    video.srcObject = stream;
    video.play().catch(() => {});
  }, [stream]);

  // ─── Sync canvas size to video ─────────────────────────────────────────
  useEffect(() => {
    const video = videoRef.current;
    const canvas = canvasRef.current;
    if (!video || !canvas) return;

    const sync = () => {
      canvas.width = video.videoWidth || 640;
      canvas.height = video.videoHeight || 480;
    };

    video.addEventListener("loadedmetadata", sync);
    return () => video.removeEventListener("loadedmetadata", sync);
  }, [stream]);

  // ─── Load glasses PNG when product changes ─────────────────────────────
  useEffect(() => {
    glassesImgRef.current = null;
    if (!selectedProduct.tryonAssetUrl) return;

    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.src = selectedProduct.tryonAssetUrl;
    img.onload = () => { glassesImgRef.current = img; };
  }, [selectedProduct]);

  // ─── Face mesh callback (stable ref) ──────────────────────────────────
  const handleFace = useCallback((data: FaceData | null) => {
    latestFaceRef.current = data;
    if (data) {
      faceDetectedAt.current = Date.now();
      startTransition(() => setFaceStatus("detected"));
    } else {
      // Grace period: keep "detected" for 500 ms after last frame
      setTimeout(() => {
        if (Date.now() - faceDetectedAt.current > 500) {
          startTransition(() => setFaceStatus("scanning"));
        }
      }, 600);
    }
  }, []);

  // ─── Start face mesh (only when stream is active and not in photo mode) ─
  useFaceMesh(videoRef, canvasRef, handleFace, !!stream && !photoMode);

  // ─── Render loop ────────────────────────────────────────────────────────
  useEffect(() => {
    if (photoMode) {
      cancelAnimationFrame(animRef.current);
      return;
    }

    const draw = () => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (!ctx || !canvas) {
        animRef.current = requestAnimationFrame(draw);
        return;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const face = latestFaceRef.current;
      if (face && face.eyeDistance > 20) {
        const config: TryonConfig = {
          ...selectedProduct.tryonConfig,
          scaleFactor:
            selectedProduct.tryonConfig.scaleFactor + sliders.scaleFactor,
          offsetY: selectedProduct.tryonConfig.offsetY + sliders.offsetY,
          tiltCorrection:
            selectedProduct.tryonConfig.tiltCorrection +
            sliders.tiltCorrection,
        };
        renderGlassesOnCanvas(ctx, face, config, glassesImgRef.current);
      }

      animRef.current = requestAnimationFrame(draw);
    };

    animRef.current = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animRef.current);
  }, [selectedProduct, sliders, photoMode]);

  // ─── Photo capture ─────────────────────────────────────────────────────
  const capturePhoto = useCallback(() => {
    const video = videoRef.current;
    const overlay = canvasRef.current;
    const outCanvas = photoCanvasRef.current;
    if (!video || !overlay || !outCanvas) return;

    outCanvas.width = video.videoWidth;
    outCanvas.height = video.videoHeight;
    const ctx = outCanvas.getContext("2d")!;

    if (mirrored && facing === "user") {
      ctx.translate(outCanvas.width, 0);
      ctx.scale(-1, 1);
    }
    ctx.drawImage(video, 0, 0);
    if (mirrored && facing === "user") {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
    }

    ctx.drawImage(overlay, 0, 0);
    setPhotoDataUrl(outCanvas.toDataURL("image/png"));
    setPhotoMode(true);
  }, [mirrored, facing]);

  const downloadPhoto = useCallback(() => {
    if (!photoDataUrl) return;
    const a = document.createElement("a");
    a.href = photoDataUrl;
    a.download = `souli-tryon-${selectedProduct.slug}.png`;
    a.click();
  }, [photoDataUrl, selectedProduct]);

  const resetPhoto = useCallback(() => {
    setPhotoDataUrl(null);
    setPhotoMode(false);
    latestFaceRef.current = null;
  }, []);

  // ─── Photo upload (static mode) ─────────────────────────────────────────
  const handlePhotoUpload = useCallback(
    (file: File) => {
      const url = URL.createObjectURL(file);
      const img = new window.Image();
      img.onload = () => {
        const canvas = canvasRef.current;
        const photoCanvas = photoCanvasRef.current;
        if (!canvas || !photoCanvas) return;
        photoCanvas.width = img.naturalWidth;
        photoCanvas.height = img.naturalHeight;
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const ctx = photoCanvas.getContext("2d")!;
        ctx.drawImage(img, 0, 0);
        setPhotoDataUrl(url);
        setPhotoMode(true);
        setShowModal(false);
        setFaceStatus("scanning");
      };
      img.src = url;
    },
    []
  );

  // ─── Status label ──────────────────────────────────────────────────────
  const statusLabel = {
    loading: "Iniciando câmera…",
    scanning: "Centralize o rosto e olhe para a câmera",
    detected: "Rosto detectado ✓",
    lost: "Rosto não detectado",
  }[faceStatus];

  const statusColor = faceStatus === "detected" ? "text-green-400" : "text-white/60";

  // ─── Render ─────────────────────────────────────────────────────────────
  return (
    <div className="relative w-full h-full flex flex-col bg-black overflow-hidden">
      {/* ── Video + Canvas overlay ───────────────────────────────────────── */}
      <div className="relative flex-1 overflow-hidden">
        {/* Live camera */}
        {!photoMode && (
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="absolute inset-0 w-full h-full object-cover"
            style={{
              transform: mirrored && facing === "user" ? "scaleX(-1)" : "none",
            }}
          />
        )}

        {/* Static photo in photo mode */}
        {photoMode && photoDataUrl && (
          <div className="absolute inset-0">
            <Image
              src={photoDataUrl}
              alt="Sua foto"
              fill
              className="object-contain"
            />
          </div>
        )}

        {/* AR canvas overlay */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{
            transform: mirrored && facing === "user" && !photoMode ? "scaleX(-1)" : "none",
          }}
        />

        {/* Hidden output canvas for capture */}
        <canvas ref={photoCanvasRef} className="hidden" />

        {/* Status badge */}
        {!photoMode && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-black/60 backdrop-blur-sm border border-white/10">
            <p className={`text-xs font-medium ${statusColor}`}>
              {faceStatus === "loading" && (
                <span className="inline-flex items-center gap-1.5">
                  <Loader2 className="w-3 h-3 animate-spin" /> {statusLabel}
                </span>
              )}
              {faceStatus !== "loading" && statusLabel}
            </p>
          </div>
        )}

        {/* ── Side controls ───────────────────────────────────────────────── */}
        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex flex-col gap-2">
          {/* Mirror toggle */}
          {!photoMode && (
            <ControlBtn
              onClick={() => setMirrored((m) => !m)}
              label="Espelhar"
              active={mirrored}
            >
              <FlipHorizontal className="w-5 h-5" />
            </ControlBtn>
          )}

          {/* Camera switch */}
          {!photoMode && hasBothCameras && (
            <ControlBtn onClick={switchCamera} label="Trocar câmera">
              <SwitchCamera className="w-5 h-5" />
            </ControlBtn>
          )}

          {/* Fine-tune */}
          {!photoMode && (
            <ControlBtn
              onClick={() => setShowControls((s) => !s)}
              label="Ajustar"
              active={showControls}
            >
              <Info className="w-5 h-5" />
            </ControlBtn>
          )}
        </div>

        {/* ── Fine-tune sliders ────────────────────────────────────────────── */}
        {showControls && !photoMode && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/70 backdrop-blur-md border border-white/10 rounded-2xl p-4 w-52 flex flex-col gap-4">
            <p className="text-white text-xs font-semibold">Ajuste fino</p>
            <Slider
              label="Escala"
              value={sliders.scaleFactor}
              min={-0.5}
              max={0.8}
              step={0.05}
              onChange={(v) =>
                setSliders((s) => ({ ...s, scaleFactor: v }))
              }
            />
            <Slider
              label="Posição vertical"
              value={sliders.offsetY}
              min={-0.3}
              max={0.3}
              step={0.01}
              onChange={(v) =>
                setSliders((s) => ({ ...s, offsetY: v }))
              }
            />
            <Slider
              label="Inclinação"
              value={sliders.tiltCorrection}
              min={-0.3}
              max={0.3}
              step={0.01}
              onChange={(v) =>
                setSliders((s) => ({ ...s, tiltCorrection: v }))
              }
            />
            <button
              className="text-xs text-white/40 hover:text-white transition"
              onClick={() => setSliders(SLIDER_DEFAULTS)}
            >
              Resetar ajustes
            </button>
          </div>
        )}
      </div>

      {/* ── Bottom bar ──────────────────────────────────────────────────────── */}
      <div className="shrink-0 bg-black/90 backdrop-blur-md border-t border-white/5 px-4 py-4 flex flex-col gap-4">
        {/* Glasses selector */}
        <GlassesSelector
          products={products}
          selected={selectedProduct}
          onSelect={(p) => {
            setSelectedProduct(p);
            setSliders(SLIDER_DEFAULTS);
          }}
        />

        {/* Action row */}
        <div className="flex items-center justify-between gap-3">
          {photoMode ? (
            <>
              <button
                onClick={resetPhoto}
                className="flex-1 py-3 rounded-full border border-white/20 text-white text-sm font-medium hover:bg-white/5 transition"
              >
                Voltar
              </button>
              <button
                onClick={downloadPhoto}
                className="flex-1 py-3 rounded-full bg-souli-purple text-white text-sm font-medium flex items-center justify-center gap-2 hover:bg-souli-purple/90 transition"
              >
                <Download className="w-4 h-4" />
                Salvar foto
              </button>
              <a
                href={selectedProduct.productUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 rounded-full bg-souli-orange text-white text-sm font-medium flex items-center justify-center hover:bg-souli-orange/90 transition text-center"
              >
                Comprar
              </a>
            </>
          ) : (
            <>
              <button
                onClick={capturePhoto}
                className="flex items-center justify-center gap-2 flex-1 py-3 rounded-full bg-white text-black text-sm font-semibold hover:bg-white/90 transition"
              >
                <CameraIcon className="w-4 h-4" />
                Tirar foto
              </button>
              <a
                href={selectedProduct.productUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 rounded-full bg-souli-orange text-white text-sm font-medium flex items-center justify-center hover:bg-souli-orange/90 transition"
              >
                Comprar este modelo
              </a>
            </>
          )}
        </div>
      </div>

      {/* ── Camera permission modal ──────────────────────────────────────── */}
      {showModal && (
        <TryOnModal
          errorType={modalError}
          onRetry={async () => {
            const ok = await startCamera(facing);
            if (ok) {
              setShowModal(false);
              setFaceStatus("scanning");
            }
          }}
          onPhotoUpload={handlePhotoUpload}
        />
      )}
    </div>
  );
}

// ─── Local sub-components ─────────────────────────────────────────────────

function ControlBtn({
  children,
  onClick,
  label,
  active,
}: {
  children: React.ReactNode;
  onClick: () => void;
  label: string;
  active?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      title={label}
      className={`w-10 h-10 flex items-center justify-center rounded-full border transition
        ${active
          ? "bg-souli-purple/80 border-souli-purple text-white"
          : "bg-black/60 border-white/15 text-white/70 hover:bg-black/80 hover:text-white"
        }`}
    >
      {children}
    </button>
  );
}

function Slider({
  label,
  value,
  min,
  max,
  step,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
}) {
  return (
    <div className="flex flex-col gap-1">
      <div className="flex justify-between">
        <span className="text-white/60 text-[10px]">{label}</span>
        <span className="text-white/40 text-[10px]">{value.toFixed(2)}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-souli-purple"
      />
    </div>
  );
}
