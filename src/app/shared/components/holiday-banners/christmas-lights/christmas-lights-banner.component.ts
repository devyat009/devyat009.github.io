import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

const BULB_COUNT = 28;

@Component({
  selector: 'app-christmas-lights-banner',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="holiday-strip" aria-hidden="true">
      <svg class="light-wire" viewBox="0 0 2800 20" preserveAspectRatio="none">
        <path [attr.d]="wirePath" fill="none" stroke="rgba(130, 142, 160, 0.7)" stroke-width="2.5" />
      </svg>
      <ul class="lightrope">
        @for (bulb of bulbs; track bulb) {
          <li
            [style.left.%]="((bulb + 0.5) / bulbCount) * 100"
            [class.bulb-off]="offBulbs().has(bulb)"
            (click)="toggleBulb(bulb)"></li>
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
      overflow-x: clip;
      overflow-y: visible;
      height: 36px;
      pointer-events: none;
    }

    .light-wire {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 20px;
      display: block;
    }

    .lightrope {
      position: relative;
      list-style: none;
      margin: 0;
      padding: 0;
      width: 100%;
      height: 36px;
    }

    .lightrope li {
      position: absolute;
      top: 9px;
      transform: translateX(-50%);
      width: 10px;
      height: 17px;
      border-radius: 50% 50% 50% 50% / 35% 35% 65% 65%;
      background: #ff3b5c;
      box-shadow: 0 2px 14px 2px rgba(255, 59, 92, 0.85);
      animation: twinkle-a 1.8s infinite alternate ease-in-out;
      pointer-events: auto;
      cursor: pointer;
    }

    .lightrope li.bulb-off {
      animation: none !important;
      opacity: 0.2 !important;
      box-shadow: none !important;
      filter: grayscale(0.7);
    }

    /* Socket cap anchored directly onto the wire at y=8 */
    .lightrope li::after {
      content: '';
      position: absolute;
      top: -4px;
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
      0%, 100% { opacity: 1; transform: translateX(-50%) scale(1); }
      50% { opacity: 0.45; transform: translateX(-50%) scale(0.92); }
    }

    @keyframes twinkle-b {
      0%, 100% { opacity: 0.5; transform: translateX(-50%) scale(0.94); }
      50% { opacity: 1; transform: translateX(-50%) scale(1.04); }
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
  readonly bulbCount = BULB_COUNT;
  readonly bulbs = Array.from({ length: BULB_COUNT }, (_, i) => i);
  readonly wirePath = this.buildWirePath(BULB_COUNT);
  readonly offBulbs = signal<Set<number>>(new Set());

  toggleBulb(index: number): void {
    this.offBulbs.update(prev => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  }

  private buildWirePath(count: number): string {
    const seg = 100;
    const parts: string[] = ['M 0 11 Q 25 7 50 7'];
    for (let i = 0; i < count - 1; i++) {
      const startX = 50 + i * seg;
      const midX = startX + seg / 2;
      const endX = startX + seg;
      parts.push(`Q ${midX} 14 ${endX} 7`);
    }
    const lastX = 50 + (count - 1) * seg;
    parts.push(`Q ${lastX + 25} 7 ${count * seg} 11`);
    return parts.join(' ');
  }
}
