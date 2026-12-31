import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-carnival-banner',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="carnival-strip" aria-hidden="true">
      <div class="ribbon"></div>
      <div class="dots">
        @for (d of dots; track d) {
          <span class="dot"></span>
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

    .carnival-strip {
      width: 100%;
      height: 20px;
      overflow: hidden;
    }

    .ribbon {
      height: 3px;
      width: 100%;
      background: linear-gradient(90deg, #ff006e, #ffbe0b, #3a86ff, #06d6a0, #8338ec, #ff006e);
      background-size: 200% 100%;
      animation: carnival-flow 5s linear infinite;
    }

    .dots {
      display: flex;
      justify-content: space-around;
      padding: 0 12px;
    }

    .dot {
      width: 6px;
      height: 6px;
      margin-top: 3px;
      border-radius: 50%;
      animation: bounce-dot 1.8s infinite ease-in-out;
    }

    .dot:nth-child(4n + 1) { background: #ff006e; }
    .dot:nth-child(4n + 2) { background: #ffbe0b; animation-delay: 0.3s; }
    .dot:nth-child(4n + 3) { background: #06d6a0; animation-delay: 0.6s; }
    .dot:nth-child(4n + 4) { background: #3a86ff; animation-delay: 0.9s; }

    @keyframes carnival-flow {
      0% { background-position: 0% 0; }
      100% { background-position: 200% 0; }
    }

    @keyframes bounce-dot {
      0%, 100% { transform: translateY(0); opacity: 0.7; }
      50% { transform: translateY(4px); opacity: 1; }
    }

    @media (prefers-reduced-motion: reduce) {
      .ribbon, .dot { animation: none; }
    }
  `],
})
export class CarnivalBannerComponent {
  readonly dots = Array.from({ length: 20 }, (_, i) => i);
}
