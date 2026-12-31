import { HolidayParticleRenderer, ParticleRenderContext } from './holiday-particle-renderer.interface';

interface Petal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  rotSpeed: number;
  swayPhase: number;
  color: string;
  alpha: number;
}

const PASTEL_COLORS = ['#f9bec7', '#bde0fe', '#cdb4db', '#fcf6bd', '#b8f2e6'];

export class EasterPetalsRenderer implements HolidayParticleRenderer {
  private petals: Petal[] = [];

  init(width: number, height: number, prefersReducedMotion: boolean): void {
    if (width === 0 || height === 0) return;

    const count = Math.min(70, Math.max(30, Math.floor((width * height) / 20000)));
    const scale = prefersReducedMotion ? 0 : 1;
    this.petals = [];

    for (let i = 0; i < count; i++) {
      this.petals.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() * 0.35 - 0.1) * scale,
        vy: (Math.random() * 0.5 + 0.25) * scale,
        size: Math.random() * 4 + 3,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() * 0.025 - 0.0125) * scale,
        swayPhase: Math.random() * Math.PI * 2,
        color: PASTEL_COLORS[Math.floor(Math.random() * PASTEL_COLORS.length)],
        alpha: Math.random() * 0.35 + 0.35,
      });
    }
  }

  render({ ctx, width, height, prefersReducedMotion }: ParticleRenderContext): void {
    for (const p of this.petals) {
      if (!prefersReducedMotion) {
        p.swayPhase += 0.02;
        p.x += p.vx + Math.sin(p.swayPhase) * 0.35;
        p.y += p.vy;
        p.rotation += p.rotSpeed;
      }

      if (p.y > height + 12) {
        p.y = -12;
        p.x = Math.random() * width;
      }
      if (p.x > width + 12) p.x = -12;
      else if (p.x < -12) p.x = width + 12;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
}
