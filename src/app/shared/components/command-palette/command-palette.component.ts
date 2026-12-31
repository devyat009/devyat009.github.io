import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  PLATFORM_ID,
  ViewChild,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { CommandPaletteService } from '../../services/command-palette.service';
import { ThemeService } from '../../services/theming.service';
import { SharedTranslationService } from 'src/app/core/translation/shared-translation-service.component';

interface PaletteAction {
  id: string;
  labelKey: string;
  groupKey: string;
  icon: string;
  keywords: string;
  run: () => void;
}

@Component({
  selector: 'app-command-palette',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslateModule],
  template: `
    @if (isOpen()) {
      <div class="palette-backdrop" (click)="onBackdropClick($event)" role="dialog" aria-modal="true" [attr.aria-label]="'CMD_PALETTE_TITLE' | translate">
        <div class="palette-dialog rounded-2xl shadow-2xl overflow-hidden">
          <div class="flex items-center gap-2.5 px-4 py-3 border-b border-[var(--glass-border)]">
            <i class="material-symbols-outlined text-xl t-secondary">search</i>
            <input
              #searchInput
              type="text"
              [value]="query()"
              (input)="onQueryInput($event)"
              [placeholder]="'CMD_PALETTE_PLACEHOLDER' | translate"
              class="palette-input flex-1 bg-transparent outline-none text-sm t-primary" />
            <kbd class="kbd-chip">ESC</kbd>
          </div>

          <div class="max-h-[75vh] overflow-y-auto p-2 space-y-1">
            @for (action of filteredActions(); track action.id; let idx = $index) {
              <button
                type="button"
                (click)="execute(action)"
                (mouseenter)="selectedIndex.set(idx)"
                class="palette-item w-full flex items-center justify-between px-3 py-2 rounded-xl text-sm transition-colors cursor-pointer"
                [class.active]="selectedIndex() === idx">
                <span class="flex items-center gap-2.5">
                  <i class="material-symbols-outlined text-lg t-secondary">{{ action.icon }}</i>
                  <span class="t-primary font-medium">{{ action.labelKey | translate }}</span>
                </span>
                <span class="text-[11px] t-fourth">{{ action.groupKey | translate }}</span>
              </button>
            } @empty {
              <div class="px-3 py-6 text-center text-sm t-fourth">
                {{ 'CMD_PALETTE_EMPTY' | translate }}
              </div>
            }
          </div>
        </div>
      </div>
    }
  `,
  styles: [`
    .palette-backdrop {
      position: fixed;
      inset: 0;
      z-index: 80;
      background: rgba(0, 0, 0, 0.55);
      backdrop-filter: blur(6px);
      -webkit-backdrop-filter: blur(6px);
      display: flex;
      align-items: flex-start;
      justify-content: center;
      padding: 14vh 16px 16px;
    }

    .palette-dialog {
      width: 100%;
      max-width: 540px;
      background: var(--dock-bg, rgba(26, 26, 26, 0.96));
      border: 1px solid var(--dock-border, rgba(255, 255, 255, 0.14));
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
    }

    .palette-input::placeholder {
      color: var(--fourth-color-text);
    }

    .kbd-chip {
      font-size: 10px;
      font-weight: 700;
      padding: 2px 6px;
      border-radius: 6px;
      background: var(--action-btn-bg, rgba(255, 255, 255, 0.08));
      border: 1px solid var(--glass-border, rgba(255, 255, 255, 0.12));
      color: var(--fourth-color-text);
    }

    .palette-item {
      background: transparent;
      border: none;
      text-align: left;

      &.active,
      &:hover {
        background: rgba(89, 109, 199, 0.2);
      }
    }
  `],
})
export class CommandPaletteComponent {
  @ViewChild('searchInput') searchInput?: ElementRef<HTMLInputElement>;

  private readonly palette = inject(CommandPaletteService);
  private readonly router = inject(Router);
  private readonly themeService = inject(ThemeService);
  private readonly translationService = inject(SharedTranslationService);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  readonly isOpen = this.palette.isOpen;
  readonly query = signal('');
  readonly selectedIndex = signal(0);

  private readonly actions: PaletteAction[] = [
    { id: 'home', labelKey: 'CMD_NAV_HOME', groupKey: 'CMD_GROUP_NAV', icon: 'dashboard', keywords: 'home inicio dashboard', run: () => this.router.navigate(['/']) },
    { id: 'projects', labelKey: 'CMD_NAV_PROJECTS', groupKey: 'CMD_GROUP_NAV', icon: 'work', keywords: 'projects projetos portfolio', run: () => this.router.navigate(['/projects']) },
    { id: 'about', labelKey: 'CMD_NAV_ABOUT', groupKey: 'CMD_GROUP_NAV', icon: 'person', keywords: 'about sobre mim career', run: () => this.router.navigate(['/about']) },
    { id: 'contact', labelKey: 'CMD_NAV_CONTACT', groupKey: 'CMD_GROUP_NAV', icon: 'contact_mail', keywords: 'contact contato email', run: () => this.router.navigate(['/contact']) },
    { id: 'cookies', labelKey: 'CMD_NAV_COOKIES', groupKey: 'CMD_GROUP_NAV', icon: 'cookie', keywords: 'cookies privacy privacidade', run: () => this.router.navigate(['/cookies']) },
    { id: 'theme', labelKey: 'CMD_ACTION_THEME', groupKey: 'CMD_GROUP_ACTION', icon: 'contrast', keywords: 'theme tema dark light escuro claro', run: () => this.themeService.toggleTheme() },
    {
      id: 'lang',
      labelKey: 'CMD_ACTION_LANG',
      groupKey: 'CMD_GROUP_ACTION',
      icon: 'translate',
      keywords: 'language idioma pt en english portugues',
      run: () => {
        const next = this.translationService.getCurrentLanguage().startsWith('pt') ? 'en' : 'pt-br';
        this.translationService.changeLanguage(next);
      },
    },
    {
      id: 'copy-email',
      labelKey: 'CMD_ACTION_COPY_EMAIL',
      groupKey: 'CMD_GROUP_ACTION',
      icon: 'content_copy',
      keywords: 'copy email copiar stanleyhigor1@gmail.com',
      run: () => {
        if (this.isBrowser && navigator.clipboard) {
          navigator.clipboard.writeText('stanleyhigor1@gmail.com').catch(() => {});
        }
      },
    },
  ];

  readonly filteredActions = computed(() => {
    const q = this.query().trim().toLowerCase();
    if (!q) return this.actions;
    return this.actions.filter(a => a.keywords.includes(q) || a.id.includes(q));
  });

  constructor() {
    effect(() => {
      if (this.isOpen() && this.isBrowser) {
        this.query.set('');
        this.selectedIndex.set(0);
        setTimeout(() => this.searchInput?.nativeElement.focus(), 0);
      }
    });
  }

  @HostListener('window:keydown', ['$event'])
  onKeyDown(event: KeyboardEvent): void {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      this.palette.toggle();
      return;
    }

    if (!this.isOpen()) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      this.palette.close();
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      const total = this.filteredActions().length;
      if (total > 0) this.selectedIndex.update(i => (i + 1) % total);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      const total = this.filteredActions().length;
      if (total > 0) this.selectedIndex.update(i => (i - 1 + total) % total);
    } else if (event.key === 'Enter') {
      const item = this.filteredActions()[this.selectedIndex()];
      if (item) {
        event.preventDefault();
        this.execute(item);
      }
    }
  }

  onQueryInput(event: Event): void {
    this.query.set((event.target as HTMLInputElement).value);
    this.selectedIndex.set(0);
  }

  onBackdropClick(event: MouseEvent): void {
    if (event.target === event.currentTarget) {
      this.palette.close();
    }
  }

  execute(action: PaletteAction): void {
    this.palette.close();
    action.run();
  }
}
