import { ChangeDetectorRef, Component, ElementRef, EventEmitter, HostListener, Output, ChangeDetectionStrategy, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { TranslateService, TranslateModule } from '@ngx-translate/core';
import { ThemeService } from '../../services/theming.service';
import { StorageService } from '../../services/storageService.service';
import { HolidayPreviewMode, HolidayThemeService } from '../../services/holiday-theme.service';
import { CommandPaletteService } from '../../services/command-palette.service';
import { HolidayBannerComponent } from '../holiday-banners/holiday-banner.component';
import { HolidayLogoOverlayComponent } from '../holiday-logo-overlay/holiday-logo-overlay.component';
import { SharedTranslationService } from 'src/app/core/translation/shared-translation-service.component';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'nav-bar-component',
  templateUrl: './nav-bar.component.html',
  styleUrl: './nav-bar.component.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [
    CommonModule,
    TranslateModule,
    RouterLink,
    RouterLinkActive,
    HolidayBannerComponent,
    HolidayLogoOverlayComponent
  ],
})
export class NavBarComponent {
  @Output() switchLang = new EventEmitter<string>();

  private readonly holidayService = inject(HolidayThemeService);
  private readonly commandPalette = inject(CommandPaletteService);

  readonly isOpenToWork: boolean = Boolean(environment.openToWork);
  readonly isLocalDev: boolean = this.holidayService.isLocalDev;
  readonly holidayOptions = this.holidayService.holidays;
  readonly previewMode = this.holidayService.previewMode;
  readonly activeHoliday = this.holidayService.activeHoliday;

  theme: boolean = false; // false = light, true = dark
  currentLang: string = '';

  animateIcon: boolean = false;
  showMobileMenu: boolean = false;
  showHolidayMenu: boolean = false;

  constructor(
    private _themeService: ThemeService,
    private _storageService: StorageService,
    private readonly _translate: TranslateService,
    private readonly _translationService: SharedTranslationService,
    private readonly _cdr: ChangeDetectorRef,
    private readonly _router: Router,
    private readonly _elementRef: ElementRef
  ) {}

  ngOnInit() {
    this._storageService.get('theme') === 'theme-dark' ? this.theme = true : this.theme = false;
    this.currentLang = this._storageService.get('language') ?? 'pt-br';
  }

  changeTheme(theme: boolean) {
    this.theme = theme;
    this._themeService.setTheme(theme ? 'theme-dark' : 'theme-light');
  }

  onSwitchLanguage(language: string) {
    this.currentLang = language;
    this.switchLang.emit(language);
  }

  navigateTo(route: string): void {
    this._router.navigate([route]);
  }

  selectHolidayPreview(mode: HolidayPreviewMode): void {
    this.holidayService.setPreviewMode(mode);
    this.showHolidayMenu = false;
  }

  openCommandPalette(): void {
    this.showMobileMenu = false;
    this.showHolidayMenu = false;
    this.commandPalette.open();
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    if (!this._elementRef.nativeElement.contains(event.target)) {
      this.showMobileMenu = false;
      this.showHolidayMenu = false;
    }
  }

  @HostListener('document:keydown.escape')
  onEscapeKey() {
    this.showMobileMenu = false;
    this.showHolidayMenu = false;
  }
}
