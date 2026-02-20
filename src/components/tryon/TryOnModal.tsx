"use client";

import { useRef, type ChangeEvent } from "react";
import { Camera, Upload, RefreshCw, Lock } from "lucide-react";

interface TryOnModalProps {
  errorType: "permission_denied" | "no_camera" | "camera_in_use" | "unknown" | null;
  onRetry: () => void;
  onPhotoUpload: (file: File) => void;
}

export function TryOnModal({ errorType, onRetry, onPhotoUpload }: TryOnModalProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) onPhotoUpload(file);
  }

  const isPermission = errorType === "permission_denied";
  const isNoCamera = errorType === "no_camera";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
      <div className="bg-souli-dark border border-white/10 rounded-3xl max-w-sm w-full p-8 text-center shadow-2xl">
        {/* Icon */}
        <div className="flex items-center justify-center w-16 h-16 mx-auto mb-6 rounded-full bg-souli-purple/20 border border-souli-purple/40">
          {isPermission ? (
            <Lock className="w-7 h-7 text-souli-purple" />
          ) : isNoCamera ? (
            <Camera className="w-7 h-7 text-souli-orange" />
          ) : (
            <Camera className="w-7 h-7 text-souli-orange" />
          )}
        </div>

        {/* Title */}
        <h2 className="text-xl font-semibold text-white mb-2">
          {isPermission
            ? "Acesso à câmera bloqueado"
            : isNoCamera
            ? "Câmera não encontrada"
            : "Câmera indisponível"}
        </h2>

        {/* Description */}
        <p className="text-white/60 text-sm mb-8 leading-relaxed">
          {isPermission
            ? "Para usar o provador virtual, permita o acesso à câmera nas configurações do seu navegador e tente novamente."
            : isNoCamera
            ? "Seu dispositivo não possui câmera disponível. Use uma foto para experimentar os óculos."
            : "Não foi possível acessar a câmera. Ela pode estar sendo usada por outro aplicativo."}
        </p>

        {/* Actions */}
        <div className="flex flex-col gap-3">
          {!isNoCamera && (
            <button
              onClick={onRetry}
              className="flex items-center justify-center gap-2 w-full py-3 px-6 rounded-full bg-souli-purple text-white font-medium text-sm hover:bg-souli-purple/90 transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              Tentar novamente
            </button>
          )}

          <button
            onClick={() => inputRef.current?.click()}
            className="flex items-center justify-center gap-2 w-full py-3 px-6 rounded-full border border-white/20 text-white font-medium text-sm hover:bg-white/5 transition-colors"
          >
            <Upload className="w-4 h-4" />
            Carregar uma foto
          </button>

          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
          />
        </div>

        {/* Privacy note */}
        <p className="mt-6 text-white/30 text-xs">
          Nenhuma imagem ou vídeo é salvo ou enviado.
        </p>
      </div>
    </div>
  );
}
