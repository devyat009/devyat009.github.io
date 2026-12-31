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
  decay: number;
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
        decay: 0,
      });
    }
  }

  render({ ctx, width, height, mouse, prefersReducedMotion }: ParticleRenderContext): void {
    if (mouse.alpha > 0.05 && !prefersReducedMotion) {
      const moveDist = Math.hypot(mouse.targetX - mouse.x, mouse.targetY - mouse.y);
      if (moveDist > 2 && this.pieces.length < 130 && Math.random() < 0.45) {
        this.pieces.push({
          x: mouse.x + (Math.random() - 0.5) * 14,
          y: mouse.y + (Math.random() - 0.5) * 14,
          vx: (Math.random() - 0.5) * 0.8,
          vy: Math.random() * 0.6 + 0.3,
          w: Math.random() * 4 + 3,
          h: Math.random() * 2.5 + 1.5,
          rotation: Math.random() * Math.PI * 2,
          rotSpeed: Math.random() * 0.08 - 0.04,
          color: CARNIVAL_COLORS[Math.floor(Math.random() * CARNIVAL_COLORS.length)],
          alpha: 0.75,
          decay: 0.014,
        });
      }
    }

    for (let i = this.pieces.length - 1; i >= 0; i--) {
      const p = this.pieces[i];
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.rotSpeed;

      if (p.decay > 0) {
        p.alpha -= p.decay;
        if (p.alpha <= 0) {
          this.pieces.splice(i, 1);
          continue;
        }
      } else {
        if (p.y > height + 10) {
          p.y = -10;
          p.x = Math.random() * width;
        }
        if (p.x < -10) p.x = width + 10;
        else if (p.x > width + 10) p.x = -10;
      }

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
