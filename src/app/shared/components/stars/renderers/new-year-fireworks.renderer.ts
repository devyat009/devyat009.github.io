import { HolidayParticleRenderer, ParticleRenderContext } from './holiday-particle-renderer.interface';

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  decay: number;
  colorIndex: number;
}

const GOLD_PALETTE_DARK = ['255, 215, 102', '255, 236, 179', '226, 232, 240', '253, 186, 116'];
const GOLD_PALETTE_LIGHT = ['180, 83, 9', '217, 119, 6', '146, 64, 14', '71, 85, 105'];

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
      colorIndex: Math.floor(Math.random() * GOLD_PALETTE_DARK.length),
    };
  }

  private spawnBurst(width: number, height: number): void {
    const cx = width * (0.15 + Math.random() * 0.7);
    const cy = height * (0.15 + Math.random() * 0.45);
    const colorIndex = Math.floor(Math.random() * GOLD_PALETTE_DARK.length);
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
        colorIndex,
      });
    }
  }

  render({ ctx, width, height, isDark, mouse, prefersReducedMotion }: ParticleRenderContext): void {
    const palette = isDark ? GOLD_PALETTE_DARK : GOLD_PALETTE_LIGHT;

    // Gentle trailing golden sparks on mouse move (matching Carnival's subtle trail)
    if (mouse.alpha > 0.05 && !prefersReducedMotion) {
      const moveDist = Math.hypot(mouse.targetX - mouse.x, mouse.targetY - mouse.y);
      if (moveDist > 2 && this.sparks.length < 130 && Math.random() < 0.45) {
        this.sparks.push({
          x: mouse.x + (Math.random() - 0.5) * 14,
          y: mouse.y + (Math.random() - 0.5) * 14,
          vx: (Math.random() - 0.5) * 0.6,
          vy: Math.random() * 0.45 + 0.15,
          radius: Math.random() * 1.4 + 0.8,
          alpha: 0.75,
          decay: 0.016,
          colorIndex: Math.floor(Math.random() * palette.length),
        });
      }
    }

    if (!prefersReducedMotion) {
      this.burstTimer++;
      if (this.burstTimer > 150) {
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

      const rgb = palette[s.colorIndex % palette.length];
      const alpha = isDark ? s.alpha : Math.min(0.95, s.alpha + 0.2);

      ctx.beginPath();
      ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
      ctx.fill();
    }
  }
}
