import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { HolidayThemeService } from '../../services/holiday-theme.service';

@Component({
  selector: 'app-holiday-footer-pet',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (bubbleText(); as text) {
      <div class="pet-bubble">{{ text }}</div>
    }
    <div class="pet-wrapper" [class.pet-bounce]="bouncing()" (click)="onPetClick()">
      @switch (activeHoliday()) {
        @case ('birthday') {
          <!-- Birthday Cake sitting on the footer (click to blow out candles!) -->
          <svg class="footer-pet footer-pet--cake" viewBox="0 0 96 92" aria-hidden="true">
            <ellipse cx="48" cy="84" rx="34" ry="5" fill="#cbd5e1" />
            <rect x="20" y="58" width="56" height="24" rx="4" fill="#f472b6" />
            <path d="M20 62 Q27 68 34 62 Q41 68 48 62 Q55 68 62 62 Q69 68 76 62 L76 58 L20 58 Z" fill="#fef3c7" />
            <rect x="28" y="38" width="40" height="20" rx="4" fill="#38bdf8" />
            <path d="M28 42 Q34 47 40 42 Q46 47 52 42 Q58 47 64 42 Q66 44 68 42 L68 38 L28 38 Z" fill="#fef3c7" />
            <rect x="37" y="24" width="3.5" height="14" rx="1" fill="#fbbf24" />
            <rect x="46.5" y="22" width="3.5" height="16" rx="1" fill="#a855f7" />
            <rect x="56" y="24" width="3.5" height="14" rx="1" fill="#34d399" />
            @if (!candlesOut()) {
              <ellipse class="cat-eye" cx="38.7" cy="20" rx="2.2" ry="3.6" fill="#fb923c" />
              <ellipse class="cat-eye" cx="48.2" cy="18" rx="2.2" ry="3.6" fill="#fbbf24" />
              <ellipse class="cat-eye" cx="57.7" cy="20" rx="2.2" ry="3.6" fill="#fb923c" />
            }
          </svg>
        }
        @case ('programmers-day') {
          <!-- Retro Terminal sitting on the footer -->
          <svg class="footer-pet footer-pet--terminal" viewBox="0 0 96 84" aria-hidden="true">
            <rect x="14" y="16" width="68" height="48" rx="6" fill="#0f172a" stroke="#10b981" stroke-width="2" />
            <rect x="20" y="22" width="56" height="36" rx="3" fill="#022c22" />
            <text x="26" y="38" font-family="monospace" font-size="10" font-weight="bold" fill="#34d399">&gt;_ 256</text>
            <rect class="cat-eye" x="26" y="45" width="7" height="2.5" fill="#6ee7b7" />
            <path d="M36 64 L60 64 L66 74 L30 74 Z" fill="#1e293b" stroke="#475569" stroke-width="1.2" />
          </svg>
        }
        @case ('christmas') {
          <!-- Snowman (Boneco de Neve) sitting on the footer -->
          <svg class="footer-pet footer-pet--snowman" viewBox="0 0 96 96" aria-hidden="true">
            <path d="M29 56 L12 46 M17 49 L14 42 M67 56 L84 46 M79 49 L82 42" stroke="#78350f" stroke-width="3" stroke-linecap="round" fill="none" />
            <circle cx="48" cy="72" r="19" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1" />
            <circle cx="48" cy="49" r="14" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1" />
            <circle cx="48" cy="47" r="1.8" fill="#1e293b" />
            <circle cx="48" cy="54" r="1.8" fill="#1e293b" />
            <circle cx="48" cy="67" r="2" fill="#1e293b" />
            <path d="M35 37 Q48 42 61 37" stroke="#dc2626" stroke-width="5.5" stroke-linecap="round" fill="none" />
            <path d="M54 38 L58 53" stroke="#dc2626" stroke-width="4.5" stroke-linecap="round" />
            <circle cx="48" cy="28" r="11" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1" />
            <circle cx="44" cy="25.5" r="1.4" fill="#1e293b" />
            <circle cx="52" cy="25.5" r="1.4" fill="#1e293b" />
            <path d="M44.5 31.5 Q48 34 51.5 31.5" stroke="#1e293b" stroke-width="1.2" fill="none" stroke-linecap="round" />
            <polygon points="48,27 59,29 48,30.5" fill="#f97316" />
            <g class="snowman-hat">
              <rect x="34" y="16" width="28" height="3.5" rx="1.7" fill="#1e293b" />
              <rect x="39" y="4" width="18" height="13" rx="2" fill="#1e293b" />
              <rect x="39" y="13" width="18" height="3" fill="#dc2626" />
            </g>
          </svg>
        }
        @case ('halloween') {
          <!-- Black Cat sitting on the footer -->
          <svg class="footer-pet footer-pet--cat" viewBox="0 0 96 84" aria-hidden="true">
            <path class="cat-tail" d="M62 72 Q86 68 84 48 Q83 40 76 42" fill="none" stroke="#1e1b2e" stroke-width="6.5" stroke-linecap="round" />
            <path class="cat-tail" d="M62 72 Q86 68 84 48 Q83 40 76 42" fill="none" stroke="rgba(196, 181, 253, 0.35)" stroke-width="1.2" stroke-linecap="round" />
            <ellipse cx="46" cy="58" rx="18" ry="21" fill="#1e1b2e" stroke="rgba(196, 181, 253, 0.45)" stroke-width="1.2" />
            <ellipse cx="38" cy="77" rx="6" ry="3.5" fill="#1e1b2e" stroke="rgba(196, 181, 253, 0.4)" stroke-width="1" />
            <ellipse cx="52" cy="77" rx="6" ry="3.5" fill="#1e1b2e" stroke="rgba(196, 181, 253, 0.4)" stroke-width="1" />
            <circle cx="44" cy="31" r="14" fill="#1e1b2e" stroke="rgba(196, 181, 253, 0.45)" stroke-width="1.2" />
            <polygon points="32,25 30,8 41,19" fill="#1e1b2e" stroke="rgba(196, 181, 253, 0.45)" stroke-width="1.1" />
            <polygon points="56,25 58,8 47,19" fill="#1e1b2e" stroke="rgba(196, 181, 253, 0.45)" stroke-width="1.1" />
            <polygon points="33,22 32,12 39,19" fill="#7c3aed" opacity="0.85" />
            <polygon points="55,22 56,12 49,19" fill="#7c3aed" opacity="0.85" />
            <ellipse class="cat-eye" cx="38.5" cy="30" rx="2.6" ry="3.2" fill="#fbbf24" />
            <ellipse class="cat-eye" cx="49.5" cy="30" rx="2.6" ry="3.2" fill="#fbbf24" />
            <circle cx="38.5" cy="30" r="1.1" fill="#14131a" />
            <circle cx="49.5" cy="30" r="1.1" fill="#14131a" />
            <polygon points="42.5,35 45.5,35 44,37" fill="#f472b6" />
            <path d="M33 42 Q44 45 55 42" stroke="#f97316" stroke-width="2.5" fill="none" stroke-linecap="round" />
          </svg>
        }
        @case ('easter') {
          <!-- Bunny sitting on the footer -->
          <svg class="footer-pet footer-pet--bunny" viewBox="0 0 92 88" aria-hidden="true">
            <circle cx="64" cy="68" r="7.5" fill="#f8fafc" />
            <ellipse cx="46" cy="62" rx="17" ry="19" fill="#f1f5f9" />
            <ellipse cx="38" cy="79" rx="6" ry="3.5" fill="#e2e8f0" />
            <ellipse cx="52" cy="79" rx="6" ry="3.5" fill="#e2e8f0" />
            <g class="bunny-ear">
              <ellipse cx="37" cy="18" rx="5.5" ry="15" transform="rotate(-10 37 18)" fill="#f8fafc" />
              <ellipse cx="37" cy="19" rx="2.8" ry="10" transform="rotate(-10 37 19)" fill="#f9a8d4" />
            </g>
            <g class="bunny-ear">
              <ellipse cx="51" cy="18" rx="5.5" ry="15" transform="rotate(10 51 18)" fill="#f8fafc" />
              <ellipse cx="51" cy="19" rx="2.8" ry="10" transform="rotate(10 51 19)" fill="#f9a8d4" />
            </g>
            <circle cx="44" cy="39" r="13.5" fill="#f8fafc" />
            <circle cx="39" cy="37" r="2" fill="#1e293b" />
            <circle cx="49" cy="37" r="2" fill="#1e293b" />
            <circle cx="39.7" cy="36.3" r="0.7" fill="#ffffff" />
            <circle cx="49.7" cy="36.3" r="0.7" fill="#ffffff" />
            <ellipse cx="35" cy="41" rx="2.6" ry="1.5" fill="#fbcfe8" />
            <ellipse cx="53" cy="41" rx="2.6" ry="1.5" fill="#fbcfe8" />
            <polygon points="42.5,41 45.5,41 44,43.5" fill="#f472b6" />
          </svg>
        }
      }
    </div>
  `,
  styles: [`
    :host {
      position: absolute;
      bottom: calc(100% - 4px);
      right: 8%;
      pointer-events: auto;
      z-index: 5;
    }

    .pet-wrapper {
      cursor: pointer;
      transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    .pet-wrapper.pet-bounce {
      animation: pet-hop 0.45s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    .pet-bubble {
      position: absolute;
      bottom: 100%;
      left: 50%;
      transform: translateX(-50%);
      margin-bottom: 4px;
      padding: 2px 8px;
      border-radius: 9999px;
      font-size: 11px;
      font-weight: 700;
      white-space: nowrap;
      background: rgba(15, 23, 42, 0.88);
      color: #f8fafc;
      border: 1px solid rgba(255, 255, 255, 0.18);
      pointer-events: none;
    }

    .footer-pet {
      width: 78px;
      height: 72px;
      display: block;
    }

    .footer-pet--cat { filter: drop-shadow(0 0 10px rgba(168, 85, 247, 0.55)); }
    .footer-pet--bunny { filter: drop-shadow(0 2px 8px rgba(244, 114, 182, 0.25)); }
    .footer-pet--snowman { filter: drop-shadow(0 2px 8px rgba(186, 230, 253, 0.35)); }
    .footer-pet--terminal { filter: drop-shadow(0 0 8px rgba(16, 185, 129, 0.4)); }

    .cat-tail { transform-origin: 62px 72px; animation: cat-tail-swish 3.5s ease-in-out infinite; }
    .cat-eye { transform-box: fill-box; transform-origin: center; animation: cat-blink 5s ease-in-out infinite; }
    .bunny-ear { transform-origin: 44px 30px; animation: ear-twitch 4s ease-in-out infinite; }

    @keyframes pet-hop {
      0%, 100% { transform: translateY(0); }
      45% { transform: translateY(-14px) scale(1.06); }
    }

    @keyframes cat-tail-swish { 0%, 100% { transform: rotate(-4deg); } 50% { transform: rotate(8deg); } }
    @keyframes cat-blink { 0%, 92%, 100% { transform: scaleY(1); } 96% { transform: scaleY(0.1); } }
    @keyframes ear-twitch { 0%, 85%, 100% { transform: rotate(0deg); } 90% { transform: rotate(-3deg); } 95% { transform: rotate(2deg); } }

    @media (max-width: 640px) {
      :host { right: 4%; }
      .footer-pet { width: 62px; height: 58px; }
    }

    @media (prefers-reduced-motion: reduce) {
      .cat-tail, .cat-eye, .bunny-ear, .pet-wrapper.pet-bounce { animation: none; }
    }
  `],
})
export class HolidayFooterPetComponent {
  private readonly holidayService = inject(HolidayThemeService);
  readonly activeHoliday = this.holidayService.activeHoliday;

  readonly candlesOut = signal(false);
  readonly bouncing = signal(false);
  readonly bubbleText = signal<string | null>(null);

  onPetClick(): void {
    const holiday = this.activeHoliday();
    this.bouncing.set(true);
    setTimeout(() => this.bouncing.set(false), 450);

    if (holiday === 'birthday') {
      this.candlesOut.set(true);
      this.showBubble('🎉');
      setTimeout(() => this.candlesOut.set(false), 3500);
    } else if (holiday === 'halloween') {
      this.showBubble('Meow!');
    } else if (holiday === 'programmers-day') {
      this.showBubble('256 OK!');
    } else if (holiday === 'christmas') {
      this.showBubble('Ho Ho Ho!');
    } else if (holiday === 'easter') {
      this.showBubble('Hop!');
    }
  }

  private showBubble(text: string): void {
    this.bubbleText.set(text);
    setTimeout(() => this.bubbleText.set(null), 1600);
  }
}
