export interface ParticleMouseState {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  isActive: boolean;
  alpha: number;
}

export interface PrimaryRgb {
  r: number;
  g: number;
  b: number;
}

export interface ParticleRenderContext {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  isDark: boolean;
  rgb: PrimaryRgb;
  mouse: ParticleMouseState;
  prefersReducedMotion: boolean;
}

export interface HolidayParticleRenderer {
  init(width: number, height: number, prefersReducedMotion: boolean): void;
  render(context: ParticleRenderContext): void;
}
