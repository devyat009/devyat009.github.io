import { Component, ChangeDetectionStrategy, signal, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { FooterComponent } from 'src/app/shared/components/footer/footer.component';
import { StorageService } from 'src/app/shared/services/storageService.service';

@Component({
  selector: 'cookies-page',
  standalone: true,
  templateUrl: './cookies.component.html',
  styleUrl: './cookies.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslateModule, RouterLink, FooterComponent],
})
export class CookiesComponent {
  private readonly storageService = inject(StorageService);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  readonly tocOpen = signal(true);
  readonly cleared = signal(false);

  toggleToc(): void {
    this.tocOpen.update(v => !v);
  }

  scrollTo(sectionId: string): void {
    if (!this.isBrowser) return;
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  clearSiteStorage(): void {
    if (!this.isBrowser) return;
    this.storageService.remove('theme');
    this.storageService.remove('language');
    sessionStorage.removeItem('redirect');
    this.cleared.set(true);
    setTimeout(() => this.cleared.set(false), 3000);
  }
}
