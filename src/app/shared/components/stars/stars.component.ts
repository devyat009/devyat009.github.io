import {
  Component,
  ElementRef,
  ViewChild,
  OnInit,
  AfterViewInit,
  OnDestroy,
  Inject,
  PLATFORM_ID,
  NgZone,
  ChangeDetectionStrategy,
  effect,
  inject,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HolidayId, HolidayThemeService } from '../../services/holiday-theme.service';
import {
  HolidayParticleRenderer,
  ParticleMouseState,
  PrimaryRgb,
} from './renderers/holiday-particle-renderer.interface';
import { ConstellationRenderer } from './renderers/constellation.renderer';
import { ChristmasSnowRenderer } from './renderers/christmas-snow.renderer';
import { NewYearFireworksRenderer } from './renderers/new-year-fireworks.renderer';
import { CarnivalConfettiRenderer } from './renderers/carnival-confetti.renderer';
import { EasterPetalsRenderer } from './renderers/easter-petals.renderer';
import { FestaJuninaEmbersRenderer } from './renderers/festa-junina-embers.renderer';
import { HalloweenBatsRenderer } from './renderers/halloween-bats.renderer';
import { BirthdayBalloonsRenderer } from './renderers/birthday-balloons.renderer';
import { ProgrammersDayMatrixRenderer } from './renderers/programmers-day-matrix.renderer';

const RENDERERS: Record<HolidayId, () => HolidayParticleRenderer> = {
  none: () => new ConstellationRenderer(),
  christmas: () => new ChristmasSnowRenderer(),
  'new-year': () => new NewYearFireworksRenderer(),
  carnival: () => new CarnivalConfettiRenderer(),
  easter: () => new EasterPetalsRenderer(),
  birthday: () => new BirthdayBalloonsRenderer(),
  'festa-junina': () => new FestaJuninaEmbersRenderer(),
  'programmers-day': () => new ProgrammersDayMatrixRenderer(),
  halloween: () => new HalloweenBatsRenderer(),
};

@Component({
  selector: 'stars-component',
  standalone: true,
  templateUrl: './stars.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./stars.component.scss'],
})
export class StarsComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('constellationCanvas', { static: false })
  canvasRef!: ElementRef<HTMLCanvasElement>;

  private readonly holidayService = inject(HolidayThemeService);

  private ctx: CanvasRenderingContext2D | null = null;
  private animationFrameId: number | null = null;
  private activeRenderer: HolidayParticleRenderer = RENDERERS.none();
  private currentHoliday: HolidayId = 'none';
  private width = 0;
  private height = 0;
  private dpr = 1;
  private prefersReducedMotion = false;

  private cachedIsDark = true;
  private cachedRgb: PrimaryRgb = { r: 89, g: 109, b: 199 };
  private bodyObserver: MutationObserver | null = null;

  private mouse: ParticleMouseState = {
    x: -2000,
    y: -2000,
    targetX: -2000,
    targetY: -2000,
    isActive: false,
    alpha: 0,
  };

  private boundOnMouseMove!: (e: MouseEvent) => void;
  private boundOnMouseLeave!: () => void;
  private boundOnTouchMove!: (e: TouchEvent) => void;
  private boundOnTouchEnd!: () => void;
  private boundOnResize!: () => void;

  constructor(
    @Inject(PLATFORM_ID) private platformId: object,
    private ngZone: NgZone
  ) {
    effect(() => {
      const holiday = this.holidayService.activeHoliday();
      if (holiday !== this.currentHoliday) {
        this.currentHoliday = holiday;
        this.activeRenderer = RENDERERS[holiday]();
        if (this.width > 0 && this.height > 0) {
          this.activeRenderer.init(this.width, this.height, this.prefersReducedMotion);
        }
      }
    });
  }

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    this.prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    this.refreshThemeCache();
    this.initThemeObserver();
    this.initCanvas();
    this.currentHoliday = this.holidayService.activeHoliday();
    this.activeRenderer = RENDERERS[this.currentHoliday]();
    this.activeRenderer.init(this.width, this.height, this.prefersReducedMotion);
    this.initEvents();

    this.ngZone.runOutsideAngular(() => {
      this.animate();
    });
  }

  ngOnDestroy(): void {
    if (!isPlatformBrowser(this.platformId)) return;

    if (this.animationFrameId !== null) {
      cancelAnimationFrame(this.animationFrameId);
    }
    this.bodyObserver?.disconnect();
    this.bodyObserver = null;
    this.removeEvents();
  }

  private initThemeObserver(): void {
    if (typeof document === 'undefined' || typeof MutationObserver === 'undefined') return;
    this.bodyObserver = new MutationObserver(() => this.refreshThemeCache());
    this.bodyObserver.observe(document.body, { attributes: true, attributeFilter: ['class'] });
  }

  private refreshThemeCache(): void {
    if (typeof document === 'undefined') return;
    this.cachedIsDark = !document.body.classList.contains('theme-light');
    const raw = getComputedStyle(document.body).getPropertyValue('--primary-color').trim();
    if (raw.startsWith('#') && raw.length === 7) {
      this.cachedRgb = {
        r: parseInt(raw.substring(1, 3), 16),
        g: parseInt(raw.substring(3, 5), 16),
        b: parseInt(raw.substring(5, 7), 16),
      };
    } else {
      this.cachedRgb = { r: 89, g: 109, b: 199 };
    }
  }

  private initCanvas(): void {
    const canvas = this.canvasRef?.nativeElement;
    if (!canvas) return;

    this.ctx = canvas.getContext('2d');
    this.updateDimensions();
  }

  private updateDimensions(): void {
    const canvas = this.canvasRef?.nativeElement;
    if (!canvas || typeof window === 'undefined') return;

    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.width = window.innerWidth;
    this.height = window.innerHeight;

    canvas.width = Math.floor(this.width * this.dpr);
    canvas.height = Math.floor(this.height * this.dpr);

    if (this.ctx) {
      this.ctx.setTransform(1, 0, 0, 1, 0, 0);
      this.ctx.scale(this.dpr, this.dpr);
    }
  }

  private initEvents(): void {
    this.boundOnMouseMove = (e: MouseEvent) => {
      if (this.mouse.targetX === -2000) {
        this.mouse.x = e.clientX;
        this.mouse.y = e.clientY;
      }
      this.mouse.targetX = e.clientX;
      this.mouse.targetY = e.clientY;
      this.mouse.isActive = true;
    };

    this.boundOnMouseLeave = () => {
      this.mouse.isActive = false;
    };

    this.boundOnTouchMove = (e: TouchEvent) => {
      if (e.touches && e.touches.length > 0) {
        const touch = e.touches[0];
        if (this.mouse.targetX === -2000) {
          this.mouse.x = touch.clientX;
          this.mouse.y = touch.clientY;
        }
        this.mouse.targetX = touch.clientX;
        this.mouse.targetY = touch.clientY;
        this.mouse.isActive = true;
      }
    };

    this.boundOnTouchEnd = () => {
      this.mouse.isActive = false;
    };

    this.boundOnResize = () => {
      this.updateDimensions();
      this.activeRenderer.init(this.width, this.height, this.prefersReducedMotion);
    };

    window.addEventListener('mousemove', this.boundOnMouseMove, { passive: true });
    window.addEventListener('mouseleave', this.boundOnMouseLeave, { passive: true });
    window.addEventListener('touchmove', this.boundOnTouchMove, { passive: true });
    window.addEventListener('touchend', this.boundOnTouchEnd, { passive: true });
    window.addEventListener('resize', this.boundOnResize, { passive: true });
  }

  private removeEvents(): void {
    if (typeof window === 'undefined') return;

    if (this.boundOnMouseMove) window.removeEventListener('mousemove', this.boundOnMouseMove);
    if (this.boundOnMouseLeave) window.removeEventListener('mouseleave', this.boundOnMouseLeave);
    if (this.boundOnTouchMove) window.removeEventListener('touchmove', this.boundOnTouchMove);
    if (this.boundOnTouchEnd) window.removeEventListener('touchend', this.boundOnTouchEnd);
    if (this.boundOnResize) window.removeEventListener('resize', this.boundOnResize);
  }

  private animate(): void {
    const loop = () => {
      this.render();
      this.animationFrameId = requestAnimationFrame(loop);
    };
    this.animationFrameId = requestAnimationFrame(loop);
  }

  private render(): void {
    if (!this.ctx || this.width === 0 || this.height === 0) return;

    this.ctx.clearRect(0, 0, this.width, this.height);

    if (this.mouse.isActive) {
      this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.1;
      this.mouse.y += (this.mouse.targetY - this.mouse.y) * 0.1;
      this.mouse.alpha += (1 - this.mouse.alpha) * 0.08;
    } else {
      this.mouse.alpha += (0 - this.mouse.alpha) * 0.04;
    }

    this.activeRenderer.render({
      ctx: this.ctx,
      width: this.width,
      height: this.height,
      isDark: this.cachedIsDark,
      rgb: this.cachedRgb,
      mouse: this.mouse,
      prefersReducedMotion: this.prefersReducedMotion,
    });
  }
}
