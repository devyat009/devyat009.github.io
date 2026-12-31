import { HolidayParticleRenderer, ParticleRenderContext } from './holiday-particle-renderer.interface';

interface ConfettiPiece {
  x: number;
  y: number;
  vx: number;
  vy: number;
  w: number;
  h: number;
  rotation: number;
  rotSpeed: number;
  color: string;
  alpha: number;
}

const CARNIVAL_COLORS = ['#ff006e', '#ffbe0b', '#3a86ff', '#06d6a0', '#8338ec'];

export class CarnivalConfettiRenderer implements HolidayParticleRenderer {
  private pieces: ConfettiPiece[] = [];

  init(width: number, height: number, prefersReducedMotion: boolean): void {
    if (width === 0 || height === 0) return;

    const count = Math.min(85, Math.max(35, Math.floor((width * height) / 17000)));
    const scale = prefersReducedMotion ? 0 : 1;
    this.pieces = [];

    for (let i = 0; i < count; i++) {
      this.pieces.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() * 0.6 - 0.3) * scale,
        vy: (Math.random() * 0.9 + 0.45) * scale,
        w: Math.random() * 5 + 4,
        h: Math.random() * 3 + 2,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() * 0.06 - 0.03) * scale,
        color: CARNIVAL_COLORS[Math.floor(Math.random() * CARNIVAL_COLORS.length)],
        alpha: Math.random() * 0.4 + 0.45,
      });
    }
  }

  render({ ctx, width, height }: ParticleRenderContext): void {
    for (const p of this.pieces) {
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.rotSpeed;

      if (p.y > height + 10) {
        p.y = -10;
        p.x = Math.random() * width;
      }
      if (p.x < -10) p.x = width + 10;
      else if (p.x > width + 10) p.x = -10;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = p.alpha;
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    }
  }
}
