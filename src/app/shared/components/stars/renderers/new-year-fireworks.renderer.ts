import { HolidayParticleRenderer, ParticleRenderContext } from './holiday-particle-renderer.interface';

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  decay: number;
  color: string;
}

const GOLD_PALETTE = ['255, 215, 102', '255, 236, 179', '226, 232, 240', '253, 186, 116'];

export class NewYearFireworksRenderer implements HolidayParticleRenderer {
  private sparks: Spark[] = [];
  private burstTimer = 0;

  init(width: number, height: number, prefersReducedMotion: boolean): void {
    if (width === 0 || height === 0) return;
    this.sparks = [];
    const count = prefersReducedMotion ? 35 : 65;

    for (let i = 0; i < count; i++) {
      this.sparks.push(this.createAmbientSpark(width, height, prefersReducedMotion));
    }
  }

  private createAmbientSpark(width: number, height: number, reduced: boolean): Spark {
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      vx: reduced ? 0 : (Math.random() - 0.5) * 0.35,
      vy: reduced ? 0 : -(Math.random() * 0.55 + 0.2),
      radius: Math.random() * 1.8 + 0.8,
      alpha: Math.random() * 0.55 + 0.3,
      decay: 0,
      color: GOLD_PALETTE[Math.floor(Math.random() * GOLD_PALETTE.length)],
    };
  }

  private spawnBurst(width: number, height: number): void {
    const cx = width * (0.15 + Math.random() * 0.7);
    const cy = height * (0.15 + Math.random() * 0.45);
    const color = GOLD_PALETTE[Math.floor(Math.random() * GOLD_PALETTE.length)];
    const count = 20;

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + Math.random() * 0.2;
      const speed = Math.random() * 1.8 + 0.8;
      this.sparks.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: Math.random() * 1.8 + 1,
        alpha: 0.9,
        decay: 0.015 + Math.random() * 0.01,
        color,
      });
    }
  }

  render({ ctx, width, height, prefersReducedMotion }: ParticleRenderContext): void {
    if (!prefersReducedMotion) {
      this.burstTimer++;
      if (this.burstTimer > 110) {
        this.burstTimer = 0;
        this.spawnBurst(width, height);
      }
    }

    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const s = this.sparks[i];
      s.x += s.vx;
      s.y += s.vy;

      if (s.decay > 0) {
        s.vy += 0.018;
        s.alpha -= s.decay;
        if (s.alpha <= 0) {
          this.sparks.splice(i, 1);
          continue;
        }
      } else {
        if (s.y < -8) s.y = height + 8;
        if (s.x < -8) s.x = width + 8;
        else if (s.x > width + 8) s.x = -8;
      }

      ctx.beginPath();
      ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${s.color}, ${s.alpha})`;
      ctx.fill();
    }
  }
}
