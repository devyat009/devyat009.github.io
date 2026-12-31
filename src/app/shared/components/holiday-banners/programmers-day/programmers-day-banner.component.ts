import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-programmers-day-banner',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="dev-strip" aria-hidden="true">
      <div class="code-line"></div>
      <div class="tokens">
        @for (token of tokens; track $index) {
          <span>{{ token }}</span>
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

    .dev-strip {
      width: 100%;
      height: 20px;
      overflow: hidden;
    }

    .code-line {
      height: 2px;
      width: 100%;
      background: linear-gradient(90deg, transparent, #10b981, #38bdf8, #10b981, transparent);
      opacity: 0.75;
    }

    .tokens {
      display: flex;
      justify-content: space-around;
      font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
      font-size: 10px;
      font-weight: 700;
      color: rgba(52, 211, 153, 0.7);
      padding-top: 2px;
    }

    :host-context(body.theme-light) .tokens {
      color: rgba(5, 150, 105, 0.75);
    }
  `],
})
export class ProgrammersDayBannerComponent {
  readonly tokens = ['</>', '0x100', '256', '{ }', '01', 'fn()', '&&', '=>', '0xFF', '</>'];
}
