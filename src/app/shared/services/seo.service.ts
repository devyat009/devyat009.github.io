import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { NavigationEnd, Router } from '@angular/router';
import { TranslateService } from '@ngx-translate/core';
import { filter } from 'rxjs';

interface RouteSeoMeta {
  pt: { title: string; description: string };
  en: { title: string; description: string };
}

const SITE_URL = 'https://devyat009.github.io';
const OG_IMAGE = `${SITE_URL}/assets/img/logo/logo3.webp`;

const ROUTE_META: Record<string, RouteSeoMeta> = {
  '/': {
    pt: {
      title: 'Higor Stanley | Desenvolvedor Full-Stack',
      description: 'Portfólio de Higor Stanley (Devyat) — Desenvolvedor Full-Stack com Angular, TypeScript, C#/.NET e mais.',
    },
    en: {
      title: 'Higor Stanley | Full-Stack Developer',
      description: 'Portfolio of Higor Stanley (Devyat) — Full-Stack Developer building with Angular, TypeScript, C#/.NET and more.',
    },
  },
  '/projects': {
    pt: {
      title: 'Projetos | Higor Stanley',
      description: 'Conheça os projetos profissionais e pessoais desenvolvidos por Higor Stanley.',
    },
    en: {
      title: 'Projects | Higor Stanley',
      description: 'Explore professional and personal software projects built by Higor Stanley.',
    },
  },
  '/about': {
    pt: {
      title: 'Sobre Mim | Higor Stanley',
      description: 'Trajetória profissional, habilidades técnicas e hobbies de Higor Stanley.',
    },
    en: {
      title: 'About Me | Higor Stanley',
      description: 'Career timeline, technical skills, and hobbies of Higor Stanley.',
    },
  },
  '/contact': {
    pt: {
      title: 'Contato | Higor Stanley',
      description: 'Entre em contato com Higor Stanley para oportunidades e projetos.',
    },
    en: {
      title: 'Contact | Higor Stanley',
      description: 'Get in touch with Higor Stanley for opportunities and collaborations.',
    },
  },
  '/cookies': {
    pt: {
      title: 'Política de Cookies | Higor Stanley',
      description: 'Como este portfólio utiliza armazenamento local do navegador sem cookies de rastreamento.',
    },
    en: {
      title: 'Cookie Policy | Higor Stanley',
      description: 'How this portfolio uses browser local storage without tracking cookies.',
    },
  },
  '/not-found': {
    pt: {
      title: '404 - Página não encontrada | Higor Stanley',
      description: 'A página solicitada não foi encontrada.',
    },
    en: {
      title: '404 - Page Not Found | Higor Stanley',
      description: 'The requested page could not be found.',
    },
  },
};

@Injectable({
  providedIn: 'root',
})
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly router = inject(Router);
  private readonly translate = inject(TranslateService);
  private readonly document = inject(DOCUMENT);

  init(): void {
    this.updateForUrl(this.router.url);

    this.router.events
      .pipe(filter((e): e is NavigationEnd => e instanceof NavigationEnd))
      .subscribe(event => {
        this.updateForUrl(event.urlAfterRedirects);
      });

    this.translate.onLangChange.subscribe(() => {
      this.updateForUrl(this.router.url);
    });
  }

  private updateForUrl(rawUrl: string): void {
    const path = (rawUrl || '/').split('?')[0].split('#')[0] || '/';
    const entry = ROUTE_META[path] ?? ROUTE_META['/'];
    const lang = (this.translate.currentLang || this.translate.defaultLang || 'pt-br').toLowerCase();
    const isEn = lang.startsWith('en');
    const copy = isEn ? entry.en : entry.pt;
    const canonicalUrl = `${SITE_URL}${path === '/' ? '/' : path}`;

    this.document.documentElement.lang = isEn ? 'en' : 'pt-BR';
    this.title.setTitle(copy.title);

    this.meta.updateTag({ name: 'description', content: copy.description });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:title', content: copy.title });
    this.meta.updateTag({ property: 'og:description', content: copy.description });
    this.meta.updateTag({ property: 'og:url', content: canonicalUrl });
    this.meta.updateTag({ property: 'og:image', content: OG_IMAGE });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary' });
    this.meta.updateTag({ name: 'twitter:title', content: copy.title });
    this.meta.updateTag({ name: 'twitter:description', content: copy.description });
    this.meta.updateTag({ name: 'twitter:image', content: OG_IMAGE });
  }
}
