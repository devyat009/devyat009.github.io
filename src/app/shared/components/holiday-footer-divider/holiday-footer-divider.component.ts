import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { HolidayId, HolidayThemeService } from '../../services/holiday-theme.service';

interface GreetingConfig {
  key: string;
  icon: string;
  accentClass: string;
}

const GREETINGS: Partial<Record<HolidayId, GreetingConfig>> = {
  christmas: { key: 'HOLIDAY_GREETING_CHRISTMAS', icon: 'ac_unit', accentClass: 'greeting--christmas' },
  'new-year': { key: 'HOLIDAY_GREETING_NEW_YEAR', icon: 'celebration', accentClass: 'greeting--new-year' },
  carnival: { key: 'HOLIDAY_GREETING_CARNIVAL', icon: 'festival', accentClass: 'greeting--carnival' },
  easter: { key: 'HOLIDAY_GREETING_EASTER', icon: 'egg', accentClass: 'greeting--easter' },
  birthday: { key: 'HOLIDAY_GREETING_BIRTHDAY', icon: 'cake', accentClass: 'greeting--birthday' },
  'festa-junina': { key: 'HOLIDAY_GREETING_FESTA_JUNINA', icon: 'local_fire_department', accentClass: 'greeting--festa-junina' },
  'programmers-day': { key: 'HOLIDAY_GREETING_PROGRAMMERS_DAY', icon: 'terminal', accentClass: 'greeting--programmers-day' },
  halloween: { key: 'HOLIDAY_GREETING_HALLOWEEN', icon: 'pest_control', accentClass: 'greeting--halloween' },
};

@Component({
  selector: 'app-holiday-footer-divider',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslateModule],
  template: `
    @if (greeting(); as g) {
      <div class="mx-6 my-4 flex items-center gap-3">
        <hr class="t-fourth flex-1" />
        <span class="holiday-greeting inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-xs font-semibold tracking-wide select-none" [class]="g.accentClass">
          <i class="material-symbols-outlined text-sm">{{ g.icon }}</i>
          <span>{{ g.key | translate }}</span>
        </span>
        <hr class="t-fourth flex-1" />
      </div>
    } @else {
      <hr class="t-fourth mx-6 my-4" />
    }
  `,
  styles: [`
    .holiday-greeting {
      border: 1px solid var(--glass-border, rgba(255, 255, 255, 0.12));
      background: var(--dock-bg, rgba(26, 26, 26, 0.5));
      white-space: nowrap;
    }

    .greeting--christmas { color: #fca5a5; border-color: rgba(248, 113, 113, 0.35); }
    .greeting--new-year { color: #fde047; border-color: rgba(250, 204, 21, 0.35); }
    .greeting--carnival { color: #f472b6; border-color: rgba(244, 114, 182, 0.35); }
    .greeting--easter { color: #f9a8d4; border-color: rgba(249, 168, 212, 0.35); }
    .greeting--birthday { color: #f472b6; border-color: rgba(244, 114, 182, 0.4); }
    .greeting--festa-junina { color: #fdba74; border-color: rgba(251, 146, 60, 0.35); }
    .greeting--programmers-day { color: #34d399; border-color: rgba(16, 185, 129, 0.4); }
    .greeting--halloween { color: #fb923c; border-color: rgba(168, 85, 247, 0.45); }

    :host-context(body.theme-light) .holiday-greeting { background: rgba(255, 255, 255, 0.75); }
    :host-context(body.theme-light) .greeting--christmas { color: #b91c1c; }
    :host-context(body.theme-light) .greeting--new-year { color: #b45309; }
    :host-context(body.theme-light) .greeting--carnival { color: #be185d; }
    :host-context(body.theme-light) .greeting--easter { color: #be185d; }
    :host-context(body.theme-light) .greeting--birthday { color: #be185d; }
    :host-context(body.theme-light) .greeting--festa-junina { color: #c2410c; }
    :host-context(body.theme-light) .greeting--programmers-day { color: #047857; }
    :host-context(body.theme-light) .greeting--halloween { color: #7e22ce; }
  `],
})
export class HolidayFooterDividerComponent {
  private readonly holidayService = inject(HolidayThemeService);
  readonly greeting = computed(() => GREETINGS[this.holidayService.activeHoliday()] ?? null);
}
