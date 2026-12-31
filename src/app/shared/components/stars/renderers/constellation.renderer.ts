import { HolidayParticleRenderer, ParticleRenderContext } from './holiday-particle-renderer.interface';

interface Star {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseAlpha: number;
  twinkleSpeed: number;
  twinklePhase: number;
  isAnchor: boolean;
}

export class ConstellationRenderer implements HolidayParticleRenderer {
  private stars: Star[] = [];

  init(width: number, height: number, prefersReducedMotion: boolean): void {
    if (width === 0 || height === 0) return;

    const count = Math.min(95, Math.max(40, Math.floor((width * height) / 16000)));
    this.stars = [];

    for (let i = 0; i < count; i++) {
      const isAnchor = Math.random() < 0.15;
      const speed = prefersReducedMotion ? 0 : Math.random() * 0.35 + 0.1;
      const angle = Math.random() * Math.PI * 2;

      this.stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        radius: isAnchor ? Math.random() * 0.8 + 2.0 : Math.random() * 0.9 + 1.0,
        baseAlpha: isAnchor ? 0.85 : Math.random() * 0.4 + 0.35,
        twinkleSpeed: Math.random() * 0.03 + 0.015,
        twinklePhase: Math.random() * Math.PI * 2,
        isAnchor,
      });
    }
  }

  render({ ctx, width, height, isDark, rgb, mouse }: ParticleRenderContext): void {
    if (mouse.alpha > 0.005) {
      const glowRadius = Math.min(width, height, 160);
      const glowBaseAlpha = isDark ? 0.22 : 0.10;
      const currentGlowAlpha = glowBaseAlpha * mouse.alpha;

      const glow = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, glowRadius);
      glow.addColorStop(0, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${currentGlowAlpha})`);
      glow.addColorStop(0.3, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${currentGlowAlpha * 0.45})`);
      glow.addColorStop(0.65, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${currentGlowAlpha * 0.12})`);
      glow.addColorStop(1, `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0)`);

      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(mouse.x, mouse.y, glowRadius, 0, Math.PI * 2);
      ctx.fill();
    }

    for (const star of this.stars) {
      star.x += star.vx;
      star.y += star.vy;

      if (star.x < 0) star.x = width;
      else if (star.x > width) star.x = 0;

      if (star.y < 0) star.y = height;
      else if (star.y > height) star.y = 0;
    }

    const maxDist = 120;
    const maxDistSq = maxDist * maxDist;
    const lineBaseAlpha = isDark ? 0.20 : 0.12;

    for (let i = 0; i < this.stars.length; i++) {
      const s1 = this.stars[i];
      for (let j = i + 1; j < this.stars.length; j++) {
        const s2 = this.stars[j];
        const dx = s1.x - s2.x;
        const dy = s1.y - s2.y;
        const distSq = dx * dx + dy * dy;

        if (distSq < maxDistSq) {
          const dist = Math.sqrt(distSq);
          const alpha = (1 - dist / maxDist) * lineBaseAlpha;

          ctx.beginPath();
          ctx.moveTo(s1.x, s1.y);
          ctx.lineTo(s2.x, s2.y);
          ctx.strokeStyle = isDark
            ? `rgba(145, 165, 250, ${alpha})`
            : `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha * 0.9})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }
    }

    if (mouse.alpha > 0.05) {
      const mouseMaxDist = 130;
      const mouseMaxDistSq = mouseMaxDist * mouseMaxDist;

      for (const star of this.stars) {
        const dx = star.x - mouse.x;
        const dy = star.y - mouse.y;
        const distSq = dx * dx + dy * dy;

        if (distSq < mouseMaxDistSq) {
          const dist = Math.sqrt(distSq);
          const alpha = (1 - dist / mouseMaxDist) * 0.45 * mouse.alpha;

          ctx.beginPath();
          ctx.moveTo(star.x, star.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = isDark
            ? `rgba(180, 195, 255, ${alpha})`
            : `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`;
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }
      }
    }

    for (const star of this.stars) {
      star.twinklePhase += star.twinkleSpeed;
      const twinkle = (Math.sin(star.twinklePhase) + 1) / 2;
      const alpha = star.baseAlpha * (0.5 + 0.5 * twinkle);

      if (star.isAnchor) {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius * 2.6, 0, Math.PI * 2);
        ctx.fillStyle = isDark
          ? `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha * 0.35})`
          : `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha * 0.22})`;
        ctx.fill();
      }

      ctx.beginPath();
      ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
      ctx.fillStyle = isDark
        ? star.isAnchor
          ? `rgba(255, 255, 255, ${alpha})`
          : `rgba(220, 230, 255, ${alpha})`
        : star.isAnchor
          ? `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`
          : `rgba(120, 130, 160, ${alpha})`;
      ctx.fill();
    }
  }
}
