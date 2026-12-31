import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-new-year-banner',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="new-year-strip" aria-hidden="true">
      <div class="shimmer-line"></div>
      <div class="sparkles">
        @for (s of sparkles; track s) {
          <span class="sparkle"></span>
        }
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

    .new-year-strip {
      position: relative;
      width: 100%;
      height: 18px;
      overflow: hidden;
    }

    .shimmer-line {
      width: 100%;
      height: 2px;
      background: linear-gradient(90deg, transparent, #f6d365, #fff3b0, #fda085, #f6d365, transparent);
      background-size: 200% 100%;
      animation: gold-shimmer 4s linear infinite;
      opacity: 0.85;
    }

    .sparkles {
      display: flex;
      justify-content: space-around;
      padding: 0 16px;
    }

    .sparkle {
      width: 5px;
      height: 5px;
      margin-top: 3px;
      border-radius: 50%;
      background: #ffe082;
      box-shadow: 0 0 8px 2px rgba(255, 224, 130, 0.8);
      animation: pulse-gold 2s infinite ease-in-out;
    }

    .sparkle:nth-child(even) {
      background: #e2e8f0;
      box-shadow: 0 0 8px 2px rgba(226, 232, 240, 0.75);
      animation-delay: 0.9s;
    }

    :host-context(body.theme-light) .shimmer-line {
      background: linear-gradient(90deg, transparent, #b45309, #d97706, #92400e, #b45309, transparent);
      background-size: 200% 100%;
    }

    :host-context(body.theme-light) .sparkle {
      background: #b45309;
      box-shadow: 0 0 6px 1px rgba(180, 83, 9, 0.55);
    }

    :host-context(body.theme-light) .sparkle:nth-child(even) {
      background: #475569;
      box-shadow: 0 0 6px 1px rgba(71, 85, 105, 0.45);
    }

    @keyframes gold-shimmer {
      0% { background-position: 200% 0; }
      100% { background-position: -200% 0; }
    }

    @keyframes pulse-gold {
      0%, 100% { opacity: 0.3; transform: scale(0.8); }
      50% { opacity: 1; transform: scale(1.2); }
    }

    @media (prefers-reduced-motion: reduce) {
      .shimmer-line, .sparkle { animation: none; }
    }
  `],
})
export class NewYearBannerComponent {
  readonly sparkles = Array.from({ length: 18 }, (_, i) => i);
}
