import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  PLATFORM_ID,
  inject,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-scroll-to-top',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslateModule],
  template: `
    @if (visible()) {
      <button
        type="button"
        (click)="scrollToTop()"
        class="scroll-top-btn"
        [attr.title]="'SCROLL_TOP' | translate"
        [attr.aria-label]="'SCROLL_TOP' | translate">
        <i class="material-symbols-outlined text-xl">arrow_upward</i>
      </button>
    }
  `,
  styles: [`
    .scroll-top-btn {
      position: fixed;
      bottom: 24px;
      right: 24px;
      z-index: 45;
      width: 42px;
      height: 42px;
      border-radius: 50%;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      background-color: var(--dock-bg, rgba(26, 26, 26, 0.88));
      border: 1px solid var(--dock-border, rgba(255, 255, 255, 0.14));
      color: var(--primary-color-text);
      backdrop-filter: blur(14px);
      -webkit-backdrop-filter: blur(14px);
      box-shadow: 0 6px 20px rgba(0, 0, 0, 0.28);
      cursor: pointer;
      transition: transform 0.25s cubic-bezier(0.34, 1.56, 0.64, 1), border-color 0.25s ease, color 0.25s ease;
      animation: fadeIn 0.25s ease-out forwards;

      &:hover {
        color: var(--secondary-color-text);
        border-color: var(--primary-color);
        transform: translateY(-3px) scale(1.06);
      }

      &:active {
        transform: scale(0.95);
      }
    }

    @media (max-width: 640px) {
      .scroll-top-btn {
        bottom: 18px;
        right: 18px;
        width: 38px;
        height: 38px;
      }
    }
  `],
})
export class ScrollToTopComponent {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  readonly visible = signal(false);

  @HostListener('window:scroll')
  onScroll(): void {
    if (!this.isBrowser) return;
    this.visible.set(window.scrollY > 360);
  }

  scrollToTop(): void {
    if (!this.isBrowser) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  }
}
