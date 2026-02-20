// Shared TypeScript types for Virtual Try-On feature

export interface TryonConfig {
  /** Multiplier over interpupillary distance to determine glasses width */
  scaleFactor: number;
  /** Horizontal offset as fraction of eye distance */
  offsetX: number;
  /** Vertical offset as fraction of eye distance (positive = down) */
  offsetY: number;
  /** Extra rotation added to the detected head tilt (radians) */
  tiltCorrection: number;
  /** Fallback frame color when no PNG asset is available */
  frameColor: string;
  /** Glasses shape used by the canvas fallback renderer */
  frameStyle: "square" | "round" | "aviator" | "sport";
}

export interface GlassesProduct {
  id: string;
  slug: string;
  name: string;
  sku: string;
  price: string;
  productUrl: string;
  thumbnailUrl: string;
  /** URL of a front-facing transparent PNG for AR overlay (optional) */
  tryonAssetUrl?: string;
  tryonConfig: TryonConfig;
  isActive: boolean;
}

/** Smoothed 2D point with optional depth */
export interface FacePoint {
  x: number;
  y: number;
  z?: number;
}

/** Result of face landmark processing */
export interface FaceData {
  landmarks: FacePoint[];
  /** Distance between iris centers in canvas pixels */
  eyeDistance: number;
  /** Center point between eyes in canvas pixels */
  eyeCenter: FacePoint;
  /** Head tilt angle in radians */
  tiltAngle: number;
}

export type CameraFacing = "user" | "environment";

export type TryOnStatus =
  | "loading"
  | "requesting_permission"
  | "no_camera"
  | "camera_denied"
  | "active"
  | "face_detected"
  | "photo_mode";
