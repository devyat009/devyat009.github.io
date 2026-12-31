import { Component, Inject, PLATFORM_ID, ChangeDetectionStrategy, OnDestroy } from '@angular/core';
import { Router, NavigationStart, NavigationEnd, NavigationCancel, NavigationError, NavigationSkipped, RouterModule } from '@angular/router';
import { ThemeService } from './shared/services/theming.service';
import { NavBarComponent } from './shared/components/nav-bar/nav-bar.component';
import { StorageService } from './shared/services/storageService.service';
import { SharedTranslationService } from './core/translation/shared-translation-service.component';
import { AppLoadingComponent } from './shared/components/app-loading/app-loading.component';
import { ImageModalComponent } from './shared/components/image-modal/image-modal.component';
import { StarsComponent } from './shared/components/stars/stars.component';
import { CommandPaletteComponent } from './shared/components/command-palette/command-palette.component';
import { ScrollToTopComponent } from './shared/components/scroll-to-top/scroll-to-top.component';
import { SeoService } from './shared/services/seo.service';
import { isPlatformBrowser } from '@angular/common';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [
    RouterModule,
    NavBarComponent,
    AppLoadingComponent,
    ImageModalComponent,
    StarsComponent,
    CommandPaletteComponent,
    ScrollToTopComponent
  ],
})
export class AppComponent implements OnDestroy {
  title = 'my-page';
  loading: boolean = false;

  private loadingShowTimer: ReturnType<typeof setTimeout> | null = null;
  private loadingSafetyTimer: ReturnType<typeof setTimeout> | null = null;
  private readonly routerSub: Subscription;

  constructor(
    private themeService: ThemeService,
    private storageService: StorageService,
    private translationService: SharedTranslationService,
    private seoService: SeoService,
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: object,
  ) {
    this.routerSub = this.router.events.subscribe(event => {
      if (event instanceof NavigationStart) {
        this.scheduleLoading();
      } else if (
        event instanceof NavigationEnd ||
        event instanceof NavigationCancel ||
        event instanceof NavigationError ||
        event instanceof NavigationSkipped
      ) {
        this.clearLoading();
      }
    });
  }

  ngOnInit() {
    this.themeService.initializeTheme();
    this.seoService.init();
    if (isPlatformBrowser(this.platformId)) {
      const redirect = sessionStorage.getItem('redirect');
      if (redirect) {
        sessionStorage.removeItem('redirect');
        this.router.navigateByUrl(redirect);
      }
    }
  }

  ngOnDestroy(): void {
    this.routerSub.unsubscribe();
    this.clearLoadingTimers();
  }

  private scheduleLoading(): void {
    this.clearLoadingTimers();
    this.loadingShowTimer = setTimeout(() => {
      this.loading = true;
    }, 200);
    this.loadingSafetyTimer = setTimeout(() => {
      this.loading = false;
    }, 8000);
  }

  private clearLoading(): void {
    this.clearLoadingTimers();
    this.loading = false;
  }

  private clearLoadingTimers(): void {
    if (this.loadingShowTimer !== null) {
      clearTimeout(this.loadingShowTimer);
      this.loadingShowTimer = null;
    }
    if (this.loadingSafetyTimer !== null) {
      clearTimeout(this.loadingSafetyTimer);
      this.loadingSafetyTimer = null;
    }
  }

  setTheme(theme: 'theme-light' | 'theme-dark', saveToStorage: boolean = true) {
    this.themeService.setTheme(theme, false);
  }

  switchLanguage(language: string): void {
    this.translationService.changeLanguage(language);
  }
}
