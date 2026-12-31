import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-birthday-banner',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="birthday-strip" aria-hidden="true">
      <div class="garland">
        @for (item of items; track item) {
          <span class="pennant"></span>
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

    .birthday-strip {
      width: 100%;
      height: 22px;
      overflow: hidden;
    }

    .garland {
      display: flex;
      justify-content: space-around;
      padding: 0 10px;
      border-top: 1.5px solid rgba(251, 191, 36, 0.55);
    }

    .pennant {
      width: 12px;
      height: 15px;
      clip-path: polygon(0 0, 100% 0, 50% 100%);
      opacity: 0.9;
      transform-origin: top center;
      animation: pennant-sway 2.6s infinite ease-in-out;
    }

    .pennant:nth-child(4n + 1) { background: #ec4899; }
    .pennant:nth-child(4n + 2) { background: #38bdf8; animation-delay: 0.35s; }
    .pennant:nth-child(4n + 3) { background: #fbbf24; animation-delay: 0.7s; }
    .pennant:nth-child(4n + 4) { background: #a855f7; animation-delay: 1.05s; }

    @keyframes pennant-sway {
      0%, 100% { transform: rotate(-4deg); }
      50% { transform: rotate(4deg); }
    }

    @media (prefers-reduced-motion: reduce) {
      .pennant { animation: none; }
    }
  `],
})
export class BirthdayBannerComponent {
  readonly items = Array.from({ length: 24 }, (_, i) => i);
}
