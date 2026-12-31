import { HolidayParticleRenderer, ParticleRenderContext } from './holiday-particle-renderer.interface';

interface Balloon {
  x: number;
  y: number;
  vy: number;
  swayPhase: number;
  swaySpeed: number;
  radius: number;
  color: string;
  alpha: number;
}

const BALLOON_COLORS = ['#ec4899', '#38bdf8', '#fbbf24', '#a855f7', '#34d399'];

export class BirthdayBalloonsRenderer implements HolidayParticleRenderer {
  private balloons: Balloon[] = [];

  init(width: number, height: number, prefersReducedMotion: boolean): void {
    if (width === 0 || height === 0) return;

    const count = Math.min(28, Math.max(12, Math.floor((width * height) / 55000)));
    const scale = prefersReducedMotion ? 0 : 1;
    this.balloons = [];

    for (let i = 0; i < count; i++) {
      this.balloons.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vy: -(Math.random() * 0.55 + 0.3) * scale,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: (Math.random() * 0.02 + 0.01) * scale,
        radius: Math.random() * 6 + 9,
        color: BALLOON_COLORS[i % BALLOON_COLORS.length],
        alpha: Math.random() * 0.25 + 0.45,
      });
    }
  }

  render({ ctx, width, height, isDark, prefersReducedMotion }: ParticleRenderContext): void {
    for (const b of this.balloons) {
      if (!prefersReducedMotion) {
        b.swayPhase += b.swaySpeed;
        b.x += Math.sin(b.swayPhase) * 0.3;
        b.y += b.vy;
      }

      if (b.y < -40) {
        b.y = height + 40;
        b.x = Math.random() * width;
      }

      ctx.save();
      ctx.globalAlpha = b.alpha;
      // Balloon string
      ctx.beginPath();
      ctx.moveTo(b.x, b.y + b.radius * 1.2);
      ctx.quadraticCurveTo(b.x + 4, b.y + b.radius * 2, b.x - 2, b.y + b.radius * 2.8);
      ctx.strokeStyle = isDark ? 'rgba(226, 232, 240, 0.5)' : 'rgba(100, 116, 139, 0.5)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Balloon body
      ctx.beginPath();
      ctx.ellipse(b.x, b.y, b.radius * 0.85, b.radius * 1.1, 0, 0, Math.PI * 2);
      ctx.fillStyle = b.color;
      ctx.fill();

      // Highlight
      ctx.beginPath();
      ctx.ellipse(b.x - b.radius * 0.25, b.y - b.radius * 0.35, b.radius * 0.16, b.radius * 0.3, -0.4, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.fill();
      ctx.restore();
    }
  }
}
