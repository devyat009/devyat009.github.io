import { HolidayParticleRenderer, ParticleRenderContext } from './holiday-particle-renderer.interface';

interface Snowflake {
  x: number;
  y: number;
  vy: number;
  vx: number;
  size: number;
  alpha: number;
  swayPhase: number;
  swaySpeed: number;
  swayAmp: number;
  rotation: number;
  rotSpeed: number;
  isCrystal: boolean;
}

export class ChristmasSnowRenderer implements HolidayParticleRenderer {
  private flakes: Snowflake[] = [];

  init(width: number, height: number, prefersReducedMotion: boolean): void {
    if (width === 0 || height === 0) return;

    const count = Math.min(115, Math.max(45, Math.floor((width * height) / 13000)));
    this.flakes = [];

    for (let i = 0; i < count; i++) {
      const isCrystal = Math.random() < 0.25;
      const speedScale = prefersReducedMotion ? 0 : 1;

      this.flakes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vy: (Math.random() * 0.75 + 0.45) * speedScale,
        vx: (Math.random() * 0.25 - 0.125) * speedScale,
        size: isCrystal ? Math.random() * 3.5 + 3.5 : Math.random() * 2.2 + 1.0,
        alpha: isCrystal ? Math.random() * 0.35 + 0.5 : Math.random() * 0.45 + 0.3,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: (Math.random() * 0.02 + 0.01) * speedScale,
        swayAmp: (Math.random() * 0.45 + 0.2) * speedScale,
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() * 0.015 - 0.0075) * speedScale,
        isCrystal,
      });
    }
  }

  render({ ctx, width, height, isDark, mouse }: ParticleRenderContext): void {
    if (mouse.alpha > 0.005) {
      const glowRadius = Math.min(width, height, 150);
      const glowAlpha = (isDark ? 0.16 : 0.08) * mouse.alpha;
      const glow = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, glowRadius);
      glow.addColorStop(0, `rgba(186, 230, 253, ${glowAlpha})`);
      glow.addColorStop(1, 'rgba(186, 230, 253, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, glowRadius, 0, Math.PI * 2);
      ctx.fill();
    }

    for (const flake of this.flakes) {
      flake.swayPhase += flake.swaySpeed;
      flake.rotation += flake.rotSpeed;

      // Subtle wind repulsion near cursor
      let windX = 0;
      if (mouse.alpha > 0.05) {
        const dx = flake.x - mouse.x;
        const dy = flake.y - mouse.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < 18000 && distSq > 1) {
          windX = (dx / Math.sqrt(distSq)) * 0.45 * mouse.alpha;
        }
      }

      flake.x += flake.vx + Math.sin(flake.swayPhase) * flake.swayAmp + windX;
      flake.y += flake.vy;

      if (flake.y > height + 10) {
        flake.y = -10;
        flake.x = Math.random() * width;
      }
      if (flake.x < -10) flake.x = width + 10;
      else if (flake.x > width + 10) flake.x = -10;

      const color = isDark
        ? `rgba(235, 245, 255, ${flake.alpha})`
        : `rgba(148, 178, 220, ${Math.min(0.85, flake.alpha + 0.15)})`;

      if (flake.isCrystal) {
        this.drawCrystal(ctx, flake.x, flake.y, flake.size, flake.rotation, color);
      } else {
        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.size, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
      }
    }
  }

  private drawCrystal(
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    radius: number,
    rotation: number,
    color: string
  ): void {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.strokeStyle = color;
    ctx.lineWidth = 1;
    ctx.lineCap = 'round';

    for (let i = 0; i < 6; i++) {
      ctx.rotate(Math.PI / 3);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -radius);
      // Small side branches
      ctx.moveTo(0, -radius * 0.55);
      ctx.lineTo(-radius * 0.25, -radius * 0.78);
      ctx.moveTo(0, -radius * 0.55);
      ctx.lineTo(radius * 0.25, -radius * 0.78);
      ctx.stroke();
    }

    ctx.restore();
  }
}
