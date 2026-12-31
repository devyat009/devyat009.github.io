import { ChangeDetectionStrategy, Component, inject, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-copy-email-btn',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslateModule],
  template: `
    <button
      type="button"
      (click)="copyEmail($event)"
      class="copy-btn inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[11px] font-medium transition-all cursor-pointer"
      [class.copied]="copied()"
      [attr.title]="'EMAIL_COPY' | translate"
      [attr.aria-label]="'EMAIL_COPY' | translate">
      <i class="material-symbols-outlined copy-icon">
        {{ copied() ? 'check' : 'content_copy' }}
      </i>
      @if (copied()) {
        <span>{{ 'EMAIL_COPIED' | translate }}</span>
      }
    </button>
  `,
  styles: [`
    :host {
      display: inline-flex;
      align-items: center;
      line-height: 1;
    }

    .copy-btn {
      padding: 2px 6px;
      font-size: 11px;
      line-height: 1.1;
      background: var(--dock-bg, rgba(26, 26, 26, 0.55));
      border: 1px solid var(--glass-border, rgba(255, 255, 255, 0.12));
      color: var(--fourth-color-text);

      &:hover {
        color: var(--secondary-color-text);
        border-color: var(--primary-color);
      }

      &.copied {
        color: #10b981;
        border-color: rgba(16, 185, 129, 0.45);
        background: rgba(16, 185, 129, 0.12);
      }
    }

    .copy-icon {
      font-size: 13px !important;
      line-height: 1 !important;
    }
  `],
})
export class CopyEmailBtnComponent {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  readonly copied = signal(false);

  async copyEmail(event: MouseEvent): Promise<void> {
    event.stopPropagation();
    if (!this.isBrowser) return;

    const email = 'stanleyhigor1@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    this.copied.set(true);
    setTimeout(() => this.copied.set(false), 2000);
  }
}
