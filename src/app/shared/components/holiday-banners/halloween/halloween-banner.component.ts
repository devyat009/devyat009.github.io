import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

@Component({
  selector: 'app-halloween-banner',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="halloween-overlay" aria-hidden="true">
      <!-- Top-left corner spider web -->
      <svg class="corner-web corner-web--left" viewBox="0 0 120 120" fill="none">
        <path d="M0 0 L120 0 M0 0 L105 48 M0 0 L82 82 M0 0 L48 105 M0 0 L0 120" stroke="currentColor" stroke-width="1.1"/>
        <path d="M24 0 Q22 14 14 22 Q8 26 0 26" stroke="currentColor" stroke-width="1"/>
        <path d="M48 0 Q44 26 28 42 Q16 50 0 52" stroke="currentColor" stroke-width="1"/>
        <path d="M74 0 Q68 40 46 62 Q26 76 0 78" stroke="currentColor" stroke-width="1"/>
        <path d="M102 0 Q92 54 64 82 Q38 100 0 104" stroke="currentColor" stroke-width="1"/>
      </svg>

      <!-- Top-right corner spider web -->
      <svg class="corner-web corner-web--right" viewBox="0 0 120 120" fill="none">
        <path d="M0 0 L120 0 M0 0 L105 48 M0 0 L82 82 M0 0 L48 105 M0 0 L0 120" stroke="currentColor" stroke-width="1.1"/>
        <path d="M24 0 Q22 14 14 22 Q8 26 0 26" stroke="currentColor" stroke-width="1"/>
        <path d="M48 0 Q44 26 28 42 Q16 50 0 52" stroke="currentColor" stroke-width="1"/>
        <path d="M74 0 Q68 40 46 62 Q26 76 0 78" stroke="currentColor" stroke-width="1"/>
        <path d="M102 0 Q92 54 64 82 Q38 100 0 104" stroke="currentColor" stroke-width="1"/>
      </svg>

      <!-- Dropping spider on a silk thread (click to scurry up) -->
      <div class="spider-drop" [class.spider-scurry]="scurrying()" (click)="scurryUp()">
        <div class="silk-thread"></div>
        <svg class="spider-svg" viewBox="0 0 40 40" fill="currentColor">
          <!-- Abdomen & head with subtle moonlit rim for dark mode visibility -->
          <ellipse cx="20" cy="17" rx="5.5" ry="7" stroke="rgba(226, 232, 240, 0.55)" stroke-width="1" />
          <circle cx="20" cy="25.5" r="3.5" stroke="rgba(226, 232, 240, 0.55)" stroke-width="1" />
          <!-- Legs (4 left, 4 right) -->
          <path d="M15 15 L6 9 L3 15 M15 18 L5 17 L2 23 M15 21 L6 24 L4 31 M16 24 L10 31 L9 36" stroke="#94a3b8" stroke-width="1.6" fill="none" stroke-linecap="round"/>
          <path d="M25 15 L34 9 L37 15 M25 18 L35 17 L38 23 M25 21 L34 24 L36 31 M24 24 L30 31 L31 36" stroke="#94a3b8" stroke-width="1.6" fill="none" stroke-linecap="round"/>
          <!-- Glowing eyes -->
          <circle cx="18.6" cy="26.5" r="1" fill="#ff7b00" />
          <circle cx="21.4" cy="26.5" r="1" fill="#ff7b00" />
        </svg>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      position: relative;
      width: 100%;
      height: 0;
      overflow: visible;
      pointer-events: none;
    }

    .halloween-overlay {
      position: relative;
      width: 100%;
      height: 0;
      overflow: visible;
    }

    .corner-web {
      position: absolute;
      top: 0;
      width: 96px;
      height: 96px;
      color: rgba(203, 213, 225, 0.32);
      filter: drop-shadow(0 0 4px rgba(168, 85, 247, 0.2));
    }

    .corner-web--left {
      left: 0;
    }

    .corner-web--right {
      right: 0;
      transform: scaleX(-1);
    }

    .spider-drop {
      position: absolute;
      top: 0;
      right: 12%;
      display: flex;
      flex-direction: column;
      align-items: center;
      transform-origin: top center;
      animation: spider-sway 4s ease-in-out infinite;
      pointer-events: auto;
      cursor: pointer;
    }

    .spider-drop.spider-scurry .silk-thread {
      animation: none;
      height: 8px;
      transition: height 0.25s ease-out;
    }

    .silk-thread {
      width: 1.5px;
      height: 18px;
      background: linear-gradient(to bottom, rgba(226, 232, 240, 0.65), rgba(226, 232, 240, 0.3));
      animation: spider-descend 9s ease-in-out infinite;
    }

    .spider-svg {
      width: 28px;
      height: 28px;
      margin-top: -2px;
      color: #26213a;
      filter: drop-shadow(0 0 6px rgba(249, 115, 22, 0.55));
    }

    @keyframes spider-descend {
      0%, 10% { height: 14px; }
      35%, 65% { height: 84px; }
      90%, 100% { height: 14px; }
    }

    @keyframes spider-sway {
      0%, 100% { transform: rotate(-2.5deg); }
      50% { transform: rotate(2.5deg); }
    }

    @media (max-width: 640px) {
      .corner-web {
        width: 70px;
        height: 70px;
      }
      .spider-drop {
        right: 18%;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .spider-drop, .silk-thread {
        animation: none;
      }
      .silk-thread {
        height: 46px;
      }
    }
  `],
})
export class HalloweenBannerComponent {
  readonly scurrying = signal(false);

  scurryUp(): void {
    this.scurrying.set(true);
    setTimeout(() => this.scurrying.set(false), 1600);
  }
}
