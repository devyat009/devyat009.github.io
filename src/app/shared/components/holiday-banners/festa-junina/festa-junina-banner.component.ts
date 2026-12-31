import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-festa-junina-banner',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="junina-strip" aria-hidden="true">
      <div class="corda">
        @for (flag of flags; track flag) {
          <span class="bandeirinha"></span>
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

    .junina-strip {
      width: 100%;
      height: 24px;
      overflow: hidden;
    }

    .corda {
      display: flex;
      justify-content: space-around;
      padding: 0 8px;
      border-top: 1.5px solid rgba(255, 220, 170, 0.5);
    }

    .bandeirinha {
      width: 14px;
      height: 17px;
      clip-path: polygon(0 0, 100% 0, 100% 100%, 50% 70%, 0 100%);
      opacity: 0.9;
      transform-origin: top center;
      animation: flag-flutter 2.8s infinite ease-in-out;
    }

    .bandeirinha:nth-child(5n + 1) { background: #ef476f; }
    .bandeirinha:nth-child(5n + 2) { background: #ffd166; animation-delay: 0.3s; }
    .bandeirinha:nth-child(5n + 3) { background: #06d6a0; animation-delay: 0.6s; }
    .bandeirinha:nth-child(5n + 4) { background: #118ab2; animation-delay: 0.9s; }
    .bandeirinha:nth-child(5n + 5) { background: #f77f00; animation-delay: 1.2s; }

    @keyframes flag-flutter {
      0%, 100% { transform: rotate(-4deg); }
      50% { transform: rotate(4deg); }
    }

    @media (prefers-reduced-motion: reduce) {
      .bandeirinha { animation: none; }
    }
  `],
})
export class FestaJuninaBannerComponent {
  readonly flags = Array.from({ length: 28 }, (_, i) => i);
}
