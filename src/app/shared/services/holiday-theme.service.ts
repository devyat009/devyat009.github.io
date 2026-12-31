import { Injectable, Inject, RendererFactory2, Renderer2, DOCUMENT, PLATFORM_ID, signal, computed } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { StorageService } from './storageService.service';
import { environment } from 'src/environments/environment';

export type HolidayId =
  | 'none'
  | 'new-year'
  | 'carnival'
  | 'easter'
  | 'birthday'
  | 'festa-junina'
  | 'programmers-day'
  | 'halloween'
  | 'christmas';

export type HolidayPreviewMode = 'auto' | HolidayId;

export interface HolidayMetadata {
  id: Exclude<HolidayId, 'none'>;
  labelKey: string;
  greetingKey: string;
  icon: string;
}

export const HOLIDAY_METADATA: readonly HolidayMetadata[] = [
  { id: 'new-year', labelKey: 'HOLIDAY_NEW_YEAR', greetingKey: 'HOLIDAY_GREETING_NEW_YEAR', icon: 'celebration' },
  { id: 'carnival', labelKey: 'HOLIDAY_CARNIVAL', greetingKey: 'HOLIDAY_GREETING_CARNIVAL', icon: 'festival' },
  { id: 'easter', labelKey: 'HOLIDAY_EASTER', greetingKey: 'HOLIDAY_GREETING_EASTER', icon: 'egg' },
  { id: 'birthday', labelKey: 'HOLIDAY_BIRTHDAY', greetingKey: 'HOLIDAY_GREETING_BIRTHDAY', icon: 'cake' },
  { id: 'festa-junina', labelKey: 'HOLIDAY_FESTA_JUNINA', greetingKey: 'HOLIDAY_GREETING_FESTA_JUNINA', icon: 'local_fire_department' },
  { id: 'programmers-day', labelKey: 'HOLIDAY_PROGRAMMERS_DAY', greetingKey: 'HOLIDAY_GREETING_PROGRAMMERS_DAY', icon: 'terminal' },
  { id: 'halloween', labelKey: 'HOLIDAY_HALLOWEEN', greetingKey: 'HOLIDAY_GREETING_HALLOWEEN', icon: 'pest_control' },
  { id: 'christmas', labelKey: 'HOLIDAY_CHRISTMAS', greetingKey: 'HOLIDAY_GREETING_CHRISTMAS', icon: 'ac_unit' },
] as const;

const PREVIEW_STORAGE_KEY = 'holiday-preview';

@Injectable({
  providedIn: 'root',
})
export class HolidayThemeService {
  private readonly renderer: Renderer2;
  private readonly isBrowser: boolean;
  private appliedBodyClass: string | null = null;

  readonly isLocalDev: boolean = !environment.production;
  readonly holidays = HOLIDAY_METADATA;

  private readonly _previewMode = signal<HolidayPreviewMode>('auto');
  private readonly _detectedHoliday = signal<HolidayId>('none');

  readonly previewMode = this._previewMode.asReadonly();
  readonly detectedHoliday = this._detectedHoliday.asReadonly();

  readonly activeHoliday = computed<HolidayId>(() => {
    const preview = this._previewMode();
    if (this.isLocalDev && preview !== 'auto') {
      return preview;
    }
    return this._detectedHoliday();
  });

  readonly activeHolidayMeta = computed<HolidayMetadata | null>(() => {
    const id = this.activeHoliday();
    if (id === 'none') return null;
    return HOLIDAY_METADATA.find(h => h.id === id) ?? null;
  });

  constructor(
    @Inject(DOCUMENT) private readonly document: Document,
    @Inject(PLATFORM_ID) platformId: object,
    private readonly storageService: StorageService,
    rendererFactory: RendererFactory2
  ) {
    this.isBrowser = isPlatformBrowser(platformId);
    this.renderer = rendererFactory.createRenderer(null, null);
    this.initialize();
  }

  private initialize(): void {
    this._detectedHoliday.set(this.resolveHolidayForDate(new Date()));

    if (this.isLocalDev && this.isBrowser) {
      const saved = this.storageService.get(PREVIEW_STORAGE_KEY) as HolidayPreviewMode | null;
      if (saved && (saved === 'auto' || saved === 'none' || HOLIDAY_METADATA.some(h => h.id === saved))) {
        this._previewMode.set(saved);
      }
    }

    this.syncBodyClass(this.activeHoliday());
  }

  setPreviewMode(mode: HolidayPreviewMode): void {
    if (!this.isLocalDev) return;

    this._previewMode.set(mode);
    if (this.isBrowser) {
      this.storageService.set(PREVIEW_STORAGE_KEY, mode);
    }
    this.syncBodyClass(this.activeHoliday());
  }

  refreshDate(referenceDate: Date = new Date()): void {
    this._detectedHoliday.set(this.resolveHolidayForDate(referenceDate));
    this.syncBodyClass(this.activeHoliday());
  }

  resolveHolidayForDate(referenceDate: Date): HolidayId {
    const year = referenceDate.getFullYear();
    const time = referenceDate.getTime();

    // Check adjacent years too so New Year's week (Dec 28 - Jan 3) works across Dec/Jan boundary
    for (const y of [year - 1, year, year + 1]) {
      const entries = this.getHolidayDatesForYear(y);
      for (const entry of entries) {
        const { start, end } = this.getWeekBounds(entry.date);
        if (time >= start.getTime() && time <= end.getTime()) {
          return entry.id;
        }
      }
    }

    return 'none';
  }

  /**
   * Returns Sunday 00:00:00.000 through Saturday 23:59:59.999 for the calendar week containing `date`.
   */
  getWeekBounds(date: Date): { start: Date; end: Date } {
    const dayOfWeek = date.getDay(); // 0 = Sunday, 6 = Saturday
    const start = new Date(date.getFullYear(), date.getMonth(), date.getDate() - dayOfWeek, 0, 0, 0, 0);
    const end = new Date(start.getFullYear(), start.getMonth(), start.getDate() + 6, 23, 59, 59, 999);
    return { start, end };
  }

  private getHolidayDatesForYear(year: number): Array<{ id: Exclude<HolidayId, 'none'>; date: Date }> {
    const easter = this.getEasterSunday(year);
    const carnival = new Date(easter.getFullYear(), easter.getMonth(), easter.getDate() - 47);

    return [
      { id: 'new-year', date: new Date(year, 0, 1) },
      { id: 'carnival', date: carnival },
      { id: 'easter', date: easter },
      { id: 'birthday', date: new Date(year, 4, 12) },
      { id: 'festa-junina', date: new Date(year, 5, 24) },
      { id: 'programmers-day', date: new Date(year, 0, 256) }, // 256th day of year (Sep 13 or Sep 12 in leap years)
      { id: 'halloween', date: new Date(year, 9, 31) },
      { id: 'christmas', date: new Date(year, 11, 25) },
    ];
  }

  /**
   * Anonymous Gregorian algorithm for Easter Sunday.
   */
  getEasterSunday(year: number): Date {
    const a = year % 19;
    const b = Math.floor(year / 100);
    const c = year % 100;
    const d = Math.floor(b / 4);
    const e = b % 4;
    const f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4);
    const k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);
    const month = Math.floor((h + l - 7 * m + 114) / 31) - 1; // 0-indexed
    const day = ((h + l - 7 * m + 114) % 31) + 1;
    return new Date(year, month, day);
  }

  private syncBodyClass(holiday: HolidayId): void {
    if (!this.isBrowser || !this.document?.body) return;

    if (this.appliedBodyClass) {
      this.renderer.removeClass(this.document.body, this.appliedBodyClass);
      this.appliedBodyClass = null;
    }

    if (holiday !== 'none') {
      const cls = `holiday-${holiday}`;
      this.renderer.addClass(this.document.body, cls);
      this.appliedBodyClass = cls;
    }
  }
}
