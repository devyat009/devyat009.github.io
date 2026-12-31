import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { FooterComponent } from 'src/app/shared/components/footer/footer.component';
import { ImageModalService } from 'src/app/shared/services/image-modal.service';
import { HolidayThemeService } from 'src/app/shared/services/holiday-theme.service';

@Component({
  selector: 'home-page',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [
    TranslateModule,
    RouterLink,
    FooterComponent
  ]
})
export class HomeComponent {
  private readonly holidayService = inject(HolidayThemeService);
  readonly activeHolidayMeta = this.holidayService.activeHolidayMeta;

  constructor(private imageModalService: ImageModalService) {}

  openImage(src: string, alt?: string, caption?: string, title?: string) {
    this.imageModalService.open({ src, alt, caption, title });
  }

  ngOnInit() {}
}
