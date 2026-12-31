import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-easter-banner',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="easter-strip" aria-hidden="true">
      <div class="bunting">
        @for (item of items; track item) {
          <span class="egg"></span>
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

    .easter-strip {
      width: 100%;
      height: 22px;
      overflow: hidden;
    }

    .bunting {
      display: flex;
      justify-content: space-around;
      padding: 0 16px;
      border-top: 1px dashed rgba(244, 180, 212, 0.55);
    }

    .egg {
      width: 9px;
      height: 12px;
      margin-top: 2px;
      border-radius: 50% 50% 45% 45% / 60% 60% 40% 40%;
      opacity: 0.85;
      animation: gentle-sway 3s infinite ease-in-out;
      transform-origin: top center;
    }

    .egg:nth-child(4n + 1) { background: #f9bec7; }
    .egg:nth-child(4n + 2) { background: #bde0fe; animation-delay: 0.4s; }
    .egg:nth-child(4n + 3) { background: #cdb4db; animation-delay: 0.8s; }
    .egg:nth-child(4n + 4) { background: #fcf6bd; animation-delay: 1.2s; }

    @keyframes gentle-sway {
      0%, 100% { transform: rotate(-5deg); }
      50% { transform: rotate(5deg); }
    }

    @media (prefers-reduced-motion: reduce) {
      .egg { animation: none; }
    }
  `],
})
export class EasterBannerComponent {
  readonly items = Array.from({ length: 20 }, (_, i) => i);
}
