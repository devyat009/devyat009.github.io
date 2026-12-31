import { HolidayParticleRenderer, ParticleRenderContext } from './holiday-particle-renderer.interface';

interface Ember {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  flickerPhase: number;
  color: string;
}

const EMBER_COLORS = ['255, 145, 0', '255, 94, 58', '255, 209, 102'];

export class FestaJuninaEmbersRenderer implements HolidayParticleRenderer {
  private embers: Ember[] = [];

  init(width: number, height: number, prefersReducedMotion: boolean): void {
    if (width === 0 || height === 0) return;

    const count = Math.min(80, Math.max(35, Math.floor((width * height) / 18000)));
    const scale = prefersReducedMotion ? 0 : 1;
    this.embers = [];

    for (let i = 0; i < count; i++) {
      this.embers.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() * 0.4 - 0.2) * scale,
        vy: -(Math.random() * 0.8 + 0.35) * scale,
        radius: Math.random() * 2.2 + 1.0,
        alpha: Math.random() * 0.45 + 0.35,
        flickerPhase: Math.random() * Math.PI * 2,
        color: EMBER_COLORS[Math.floor(Math.random() * EMBER_COLORS.length)],
      });
    }
  }

  render({ ctx, width, height, prefersReducedMotion }: ParticleRenderContext): void {
    for (const e of this.embers) {
      if (!prefersReducedMotion) {
        e.flickerPhase += 0.08;
        e.x += e.vx + Math.sin(e.flickerPhase * 0.4) * 0.25;
        e.y += e.vy;
      }

      if (e.y < -10) {
        e.y = height + 10;
        e.x = Math.random() * width;
      }
      if (e.x < -10) e.x = width + 10;
      else if (e.x > width + 10) e.x = -10;

      const flicker = 0.65 + 0.35 * Math.sin(e.flickerPhase);
      ctx.beginPath();
      ctx.arc(e.x, e.y, e.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${e.color}, ${e.alpha * flicker})`;
      ctx.fill();
    }
  }
}
