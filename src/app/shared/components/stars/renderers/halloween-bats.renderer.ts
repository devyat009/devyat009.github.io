import { HolidayParticleRenderer, ParticleRenderContext } from './holiday-particle-renderer.interface';

interface Bat {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  wingPhase: number;
  wingSpeed: number;
  alpha: number;
  isFollower: boolean;
  orbitAngle: number;
  orbitRadius: number;
}

interface Wisp {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  color: string;
}

export class HalloweenBatsRenderer implements HolidayParticleRenderer {
  private bats: Bat[] = [];
  private wisps: Wisp[] = [];

  init(width: number, height: number, prefersReducedMotion: boolean): void {
    if (width === 0 || height === 0) return;

    const scale = prefersReducedMotion ? 0 : 1;
    const batCount = Math.min(24, Math.max(12, Math.floor((width * height) / 60000)));
    const wispCount = Math.min(45, Math.max(20, Math.floor((width * height) / 30000)));

    this.bats = [];
    this.wisps = [];

    for (let i = 0; i < batCount; i++) {
      const dir = Math.random() < 0.5 ? 1 : -1;
      const isFollower = i < 7; // 7 bats follow the mouse cursor when active
      this.bats.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: dir * (Math.random() * 0.75 + 0.45) * scale,
        vy: (Math.random() * 0.3 - 0.15) * scale,
        size: isFollower ? Math.random() * 4 + 6.5 : Math.random() * 5 + 7,
        wingPhase: Math.random() * Math.PI * 2,
        wingSpeed: (Math.random() * 0.1 + 0.12) * scale,
        alpha: Math.random() * 0.3 + 0.5,
        isFollower,
        orbitAngle: (Math.PI * 2 * i) / 7,
        orbitRadius: 24 + (i % 4) * 12,
      });
    }

    for (let i = 0; i < wispCount; i++) {
      this.wisps.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() * 0.3 - 0.15) * scale,
        vy: (Math.random() * 0.3 - 0.15) * scale,
        radius: Math.random() * 2 + 1,
        alpha: Math.random() * 0.3 + 0.2,
        color: Math.random() < 0.5 ? '168, 85, 247' : '255, 123, 0',
      });
    }
  }

  render({ ctx, width, height, isDark, mouse, prefersReducedMotion }: ParticleRenderContext): void {
    for (const w of this.wisps) {
      w.x += w.vx;
      w.y += w.vy;
      if (w.x < 0) w.x = width;
      else if (w.x > width) w.x = 0;
      if (w.y < 0) w.y = height;
      else if (w.y > height) w.y = 0;

      ctx.beginPath();
      ctx.arc(w.x, w.y, w.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${w.color}, ${w.alpha})`;
      ctx.fill();
    }

    for (const bat of this.bats) {
      const following = bat.isFollower && mouse.alpha > 0.08 && !prefersReducedMotion;
      bat.wingPhase += following ? bat.wingSpeed * 1.55 : bat.wingSpeed;

      if (following) {
        bat.orbitAngle += 0.035;
        const targetX = mouse.x + Math.cos(bat.orbitAngle) * bat.orbitRadius;
        const targetY = mouse.y + Math.sin(bat.orbitAngle) * (bat.orbitRadius * 0.7);
        bat.x += (targetX - bat.x) * 0.085;
        bat.y += (targetY - bat.y) * 0.085;
      } else {
        bat.x += bat.vx;
        bat.y += bat.vy + Math.sin(bat.wingPhase * 0.5) * 0.25;

        if (bat.x < -30) bat.x = width + 30;
        else if (bat.x > width + 30) bat.x = -30;
        if (bat.y < -30) bat.y = height + 30;
        else if (bat.y > height + 30) bat.y = -30;
      }

      this.drawBat(ctx, bat, isDark);
    }
  }

  private drawBat(ctx: CanvasRenderingContext2D, bat: Bat, isDark: boolean): void {
    const flap = Math.sin(bat.wingPhase) * bat.size * 0.55;
    const s = bat.size;

    ctx.save();
    ctx.translate(bat.x, bat.y);
    ctx.globalAlpha = bat.alpha;
    ctx.fillStyle = isDark ? '#cbd5e1' : '#334155';

    ctx.beginPath();
    ctx.ellipse(0, 0, s * 0.22, s * 0.35, 0, 0, Math.PI * 2);
    ctx.moveTo(-s * 0.15, -s * 0.1);
    ctx.quadraticCurveTo(-s * 0.75, -s * 0.6 + flap, -s * 1.2, -s * 0.1 + flap);
    ctx.quadraticCurveTo(-s * 0.65, s * 0.2 + flap * 0.4, -s * 0.15, s * 0.15);
    ctx.moveTo(s * 0.15, -s * 0.1);
    ctx.quadraticCurveTo(s * 0.75, -s * 0.6 + flap, s * 1.2, -s * 0.1 + flap);
    ctx.quadraticCurveTo(s * 0.65, s * 0.2 + flap * 0.4, s * 0.15, s * 0.15);
    ctx.fill();
    ctx.restore();
  }
}
