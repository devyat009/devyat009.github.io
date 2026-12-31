import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { HolidayThemeService } from '../../services/holiday-theme.service';

@Component({
  selector: 'app-holiday-logo-overlay',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @switch (activeHoliday()) {
      @case ('christmas') {
        <!-- Santa Red Hat on HS Logo -->
        <svg class="logo-hat logo-hat--santa" viewBox="0 0 64 48" aria-hidden="true">
          <path d="M12 34 C14 14, 34 6, 52 14 C44 18, 42 26, 46 34 Z" fill="#dc2626" />
          <path d="M12 34 C22 30, 36 30, 46 34" stroke="#b91c1c" stroke-width="2" fill="none" />
          <rect x="9" y="31" width="40" height="8" rx="4" fill="#f8fafc" />
          <circle cx="53" cy="15" r="5" fill="#f8fafc" />
        </svg>
      }
      @case ('halloween') {
        <!-- Witch Hat on HS Logo -->
        <svg class="logo-hat logo-hat--witch" viewBox="0 0 64 48" aria-hidden="true">
          <ellipse cx="32" cy="36" rx="26" ry="5.5" fill="#1e1b2e" stroke="#a855f7" stroke-width="1.2" />
          <path d="M18 35 L29 8 L40 16 L45 35 Z" fill="#1e1b2e" />
          <path d="M20 31 Q32 33 44 31" stroke="#f97316" stroke-width="3.5" fill="none" />
          <rect x="29" y="29" width="6" height="5" rx="1" fill="#fbbf24" />
        </svg>
      }
      @case ('carnival') {
        <!-- Carnival Mask on HS Logo -->
        <svg class="logo-carnival-mask" viewBox="0 0 64 40" aria-hidden="true">
          <!-- Feathers -->
          <path d="M30 16 Q22 4 14 8 Q22 14 28 18" fill="#ff006e" />
          <path d="M32 15 Q32 2 35 4 Q36 10 34 15" fill="#ffbe0b" />
          <path d="M34 16 Q42 4 50 8 Q42 14 36 18" fill="#06d6a0" />
          <!-- Mask -->
          <path d="M12 22 Q22 14 32 20 Q42 14 52 22 Q49 32 39 30 Q35 28 32 25 Q29 28 25 30 Q15 32 12 22 Z" fill="#8338ec" stroke="#ffbe0b" stroke-width="1.6" />
          <!-- Eye cutouts -->
          <ellipse cx="23" cy="23" rx="4.5" ry="2.6" fill="#0f172a" />
          <ellipse cx="41" cy="23" rx="4.5" ry="2.6" fill="#0f172a" />
          <circle cx="32" cy="20.5" r="1.8" fill="#ffbe0b" />
        </svg>
      }
      @case ('birthday') {
        <!-- Birthday Party Hat on HS Logo -->
        <svg class="logo-hat logo-hat--party" viewBox="0 0 56 48" aria-hidden="true">
          <polygon points="12,40 28,8 44,40" fill="#ec4899" stroke="#f472b6" stroke-width="1.2" />
          <path d="M18 28 L38 28 M15 34 L41 34" stroke="#fbbf24" stroke-width="3" />
          <circle cx="28" cy="7" r="4.5" fill="#38bdf8" />
        </svg>
      }
      @case ('festa-junina') {
        <!-- Chapéu de Palha on HS Logo -->
        <svg class="logo-hat logo-hat--straw" viewBox="0 0 68 44" aria-hidden="true">
          <!-- Brim -->
          <ellipse cx="34" cy="30" rx="30" ry="7.5" fill="#eab308" stroke="#ca8a04" stroke-width="1.2" />
          <!-- Crown -->
          <path d="M18 29 L22 10 Q34 7 46 10 L50 29 Z" fill="#facc15" stroke="#ca8a04" stroke-width="1.2" />
          <!-- Straw weave lines -->
          <path d="M23 16 Q34 14 45 16 M21 21 Q34 19 47 21" stroke="#ca8a04" stroke-width="1" fill="none" opacity="0.7" />
          <!-- Red ribbon band -->
          <path d="M19 25 Q34 27 49 25 L50 29 Q34 31 18 29 Z" fill="#dc2626" />
        </svg>
      }
      @case ('programmers-day') {
        <!-- Cool Syntax Glasses / Code Tag on HS Logo -->
        <svg class="logo-code-glasses" viewBox="0 0 64 26" aria-hidden="true">
          <rect x="6" y="6" width="22" height="14" rx="3" fill="#0f172a" stroke="#10b981" stroke-width="2" />
          <rect x="36" y="6" width="22" height="14" rx="3" fill="#0f172a" stroke="#10b981" stroke-width="2" />
          <line x1="28" y1="12" x2="36" y2="12" stroke="#10b981" stroke-width="2.2" />
          <text x="17" y="16" text-anchor="middle" font-size="9" font-family="monospace" font-weight="bold" fill="#34d399">0</text>
          <text x="47" y="16" text-anchor="middle" font-size="9" font-family="monospace" font-weight="bold" fill="#34d399">1</text>
        </svg>
      }
      @case ('easter') {
        <!-- Bunny Ears on top of HS Logo -->
        <svg class="logo-hat logo-hat--bunny-ears" viewBox="0 0 64 44" aria-hidden="true">
          <g transform="rotate(-10 22 34)">
            <ellipse cx="22" cy="20" rx="6.5" ry="17" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2" />
            <ellipse cx="22" cy="21" rx="3.4" ry="11.5" fill="#f9a8d4" />
          </g>
          <g transform="rotate(10 42 34)">
            <ellipse cx="42" cy="20" rx="6.5" ry="17" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2" />
            <ellipse cx="42" cy="21" rx="3.4" ry="11.5" fill="#f9a8d4" />
          </g>
        </svg>
        <!-- Bunny Nose & Whiskers (nariz) centered on HS Logo -->
        <svg class="logo-bunny-nose" viewBox="0 0 48 24" aria-hidden="true">
          <path d="M4 9 L17 11 M3 14 L17 13 M44 9 L31 11 M45 14 L31 13" stroke="#f8fafc" stroke-width="1.4" stroke-linecap="round" opacity="0.85" />
          <path d="M20 9 Q24 7 28 9 L24 15 Z" fill="#f472b6" />
        </svg>
      }
    }
  `,
  styles: [`
    :host {
      position: absolute;
      inset: 0;
      z-index: 10;
      pointer-events: none;
      overflow: visible;
    }

    .logo-hat {
      display: block;
      position: absolute;
      left: 50%;
      pointer-events: none;
      filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.35));
    }

    .logo-hat--santa {
      top: -10px;
      width: 34px;
      height: 24px;
      transform: translateX(-45%) rotate(-10deg);
    }

    .logo-hat--witch {
      top: -11px;
      width: 38px;
      height: 26px;
      transform: translateX(-50%) rotate(-8deg);
    }

    .logo-hat--straw {
      top: -10px;
      width: 42px;
      height: 24px;
      transform: translateX(-50%) rotate(-6deg);
    }

    .logo-hat--party {
      top: -11px;
      width: 30px;
      height: 24px;
      transform: translateX(-50%) rotate(-8deg);
    }

    .logo-hat--bunny-ears {
      top: -10px;
      width: 32px;
      height: 20px;
      transform: translateX(-50%);
    }

    .logo-bunny-nose {
      position: absolute;
      left: 50%;
      top: 56%;
      width: 28px;
      height: 14px;
      transform: translate(-50%, -50%);
      filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.45));
    }

    .logo-carnival-mask {
      display: block;
      position: absolute;
      left: 50%;
      top: 36%;
      width: 38px;
      height: 24px;
      transform: translate(-50%, -50%) rotate(-5deg);
      filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.4));
    }

    .logo-code-glasses {
      position: absolute;
      left: 50%;
      top: 44%;
      width: 36px;
      height: 15px;
      transform: translate(-50%, -50%);
      filter: drop-shadow(0 0 5px rgba(16, 185, 129, 0.55));
    }
  `],
})
export class HolidayLogoOverlayComponent {
  private readonly holidayService = inject(HolidayThemeService);
  readonly activeHoliday = this.holidayService.activeHoliday;
}
