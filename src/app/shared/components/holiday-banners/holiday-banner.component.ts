import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { HolidayThemeService } from '../../services/holiday-theme.service';
import { ChristmasLightsBannerComponent } from './christmas-lights/christmas-lights-banner.component';
import { NewYearBannerComponent } from './new-year/new-year-banner.component';
import { CarnivalBannerComponent } from './carnival/carnival-banner.component';
import { EasterBannerComponent } from './easter/easter-banner.component';
import { FestaJuninaBannerComponent } from './festa-junina/festa-junina-banner.component';
import { HalloweenBannerComponent } from './halloween/halloween-banner.component';
import { BirthdayBannerComponent } from './birthday/birthday-banner.component';
import { ProgrammersDayBannerComponent } from './programmers-day/programmers-day-banner.component';

@Component({
  selector: 'app-holiday-banner',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    ChristmasLightsBannerComponent,
    NewYearBannerComponent,
    CarnivalBannerComponent,
    EasterBannerComponent,
    FestaJuninaBannerComponent,
    HalloweenBannerComponent,
    BirthdayBannerComponent,
    ProgrammersDayBannerComponent,
  ],
  template: `
    @switch (activeHoliday()) {
      @case ('christmas') {
        <app-christmas-lights-banner />
      }
      @case ('new-year') {
        <app-new-year-banner />
      }
      @case ('carnival') {
        <app-carnival-banner />
      }
      @case ('easter') {
        <app-easter-banner />
      }
      @case ('birthday') {
        <app-birthday-banner />
      }
      @case ('festa-junina') {
        <app-festa-junina-banner />
      }
      @case ('programmers-day') {
        <app-programmers-day-banner />
      }
      @case ('halloween') {
        <app-halloween-banner />
      }
    }
  `,
})
export class HolidayBannerComponent {
  private readonly holidayService = inject(HolidayThemeService);
  readonly activeHoliday = this.holidayService.activeHoliday;
}
