import { HolidayParticleRenderer, ParticleRenderContext } from './holiday-particle-renderer.interface';

interface MatrixGlyph {
  x: number;
  y: number;
  vy: number;
  char: string;
  alpha: number;
  size: number;
}

const GLYPHS = ['0', '1', '</>', '{ }', '256', '=>'];

export class ProgrammersDayMatrixRenderer implements HolidayParticleRenderer {
  private glyphs: MatrixGlyph[] = [];

  init(width: number, height: number, prefersReducedMotion: boolean): void {
    if (width === 0 || height === 0) return;

    const count = Math.min(75, Math.max(30, Math.floor((width * height) / 20000)));
    const scale = prefersReducedMotion ? 0 : 1;
    this.glyphs = [];

    for (let i = 0; i < count; i++) {
      this.glyphs.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vy: (Math.random() * 0.75 + 0.35) * scale,
        char: GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
        alpha: Math.random() * 0.35 + 0.25,
        size: Math.random() * 4 + 10,
      });
    }
  }

  render({ ctx, width, height, isDark, prefersReducedMotion }: ParticleRenderContext): void {
    ctx.save();
    ctx.textAlign = 'center';

    for (const g of this.glyphs) {
      if (!prefersReducedMotion) {
        g.y += g.vy;
        if (Math.random() < 0.008) {
          g.char = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
      }

      if (g.y > height + 16) {
        g.y = -16;
        g.x = Math.random() * width;
      }

      ctx.font = `600 ${Math.round(g.size)}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
      ctx.fillStyle = isDark
        ? `rgba(52, 211, 153, ${g.alpha})`
        : `rgba(5, 150, 105, ${g.alpha + 0.12})`;
      ctx.fillText(g.char, g.x, g.y);
    }

    ctx.restore();
  }
}
