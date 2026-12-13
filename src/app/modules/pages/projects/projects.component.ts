import { AfterViewInit, Component, ChangeDetectionStrategy, DestroyRef, ElementRef, inject } from "@angular/core";
import { RouterLink } from "@angular/router";
import { TranslateModule } from "@ngx-translate/core";
import { FooterComponent } from "src/app/shared/components/footer/footer.component";
import { StarsComponent } from "src/app/shared/components/stars/stars.component";
import { ImageModalService } from "src/app/shared/services/image-modal.service";
import { environment } from "src/environments/environment";

@Component({
  selector: 'projects-page',
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
  changeDetection: ChangeDetectionStrategy.Eager,
  imports: [
    TranslateModule,
    FooterComponent,
    StarsComponent,
    RouterLink
  ]
})
export class ProjectsComponent implements AfterViewInit {
  readonly isOpenToWork: boolean = Boolean(environment.openToWork);
  private readonly destroyRef = inject(DestroyRef);

  constructor(
    private imageModalService: ImageModalService,
    private elRef: ElementRef<HTMLElement>
  ) {}

  openImage(src: string, alt?: string, caption?: string, title?: string) {
    this.imageModalService.open({ src, alt, caption, title });
  }

  ngOnInit() {
    // Any initialization logic can go here
  }

  ngAfterViewInit() {
    if (typeof window === 'undefined') return;
    const cards = this.elRef.nativeElement.querySelectorAll<HTMLElement>('.project-card');
    const cleanups: Array<() => void> = [];

    cards.forEach((card) => {
      const onLeave = () => {
        const desc = card.querySelector<HTMLElement>('.description');
        if (desc && desc.scrollTop > 0) {
          desc.scrollTop = 0;
        }
      };
      card.addEventListener('mouseleave', onLeave);
      cleanups.push(() => card.removeEventListener('mouseleave', onLeave));
    });

    this.destroyRef.onDestroy(() => cleanups.forEach((fn) => fn()));
  }
}
