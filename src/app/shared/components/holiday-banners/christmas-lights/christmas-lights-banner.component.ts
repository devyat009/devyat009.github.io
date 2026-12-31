import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-christmas-lights-banner',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="holiday-strip" aria-hidden="true">
      <ul class="lightrope">
        @for (bulb of bulbs; track bulb) {
          <li></li>
        }
      </ul>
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

    .holiday-strip {
      position: relative;
      width: 100%;
      overflow: hidden;
      height: 36px;
      pointer-events: none;
    }

    .lightrope {
      display: flex;
      justify-content: space-around;
      align-items: flex-start;
      list-style: none;
      margin: 0;
      padding: 0 8px;
      width: 100%;
      white-space: nowrap;
    }

    .lightrope li {
      position: relative;
      width: 10px;
      height: 18px;
      border-radius: 50% 50% 50% 50% / 35% 35% 65% 65%;
      margin-top: 6px;
      background: #ff3b5c;
      box-shadow: 0 2px 14px 2px rgba(255, 59, 92, 0.85);
      animation: twinkle-a 1.8s infinite alternate ease-in-out;
    }

    /* Wire arc between bulbs */
    .lightrope li::before {
      content: '';
      position: absolute;
      top: -6px;
      left: 50%;
      width: 48px;
      height: 10px;
      border-bottom: 1.5px solid rgba(120, 130, 145, 0.55);
      border-radius: 50%;
      transform: translateX(-8%);
      pointer-events: none;
    }

    /* Socket cap */
    .lightrope li::after {
      content: '';
      position: absolute;
      top: -3px;
      left: 2px;
      width: 6px;
      height: 5px;
      background: #2f3542;
      border-radius: 2px 2px 0 0;
    }

    .lightrope li:nth-child(4n + 2) {
      background: #ffd166;
      box-shadow: 0 2px 14px 2px rgba(255, 209, 102, 0.85);
      animation-name: twinkle-b;
      animation-duration: 1.5s;
    }

    .lightrope li:nth-child(4n + 3) {
      background: #2ec4b6;
      box-shadow: 0 2px 14px 2px rgba(46, 196, 182, 0.85);
      animation-name: twinkle-a;
      animation-duration: 2.1s;
    }

    .lightrope li:nth-child(4n + 4) {
      background: #6ea8fe;
      box-shadow: 0 2px 14px 2px rgba(110, 168, 254, 0.85);
      animation-name: twinkle-b;
      animation-duration: 1.7s;
    }

    .lightrope li:nth-child(odd) {
      animation-delay: 0.4s;
    }

    @keyframes twinkle-a {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.45; transform: scale(0.92); }
    }

    @keyframes twinkle-b {
      0%, 100% { opacity: 0.5; transform: scale(0.94); }
      50% { opacity: 1; transform: scale(1.04); }
    }

    @media (prefers-reduced-motion: reduce) {
      .lightrope li {
        animation: none;
        opacity: 0.9;
      }
    }
  `],
})
export class ChristmasLightsBannerComponent {
  readonly bulbs = Array.from({ length: 28 }, (_, i) => i);
}
