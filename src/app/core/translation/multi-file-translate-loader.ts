import { HttpClient } from '@angular/common/http';
import { TranslateLoader } from '@ngx-translate/core';
import { forkJoin, Observable, of } from 'rxjs';
import { catchError, map, shareReplay } from 'rxjs/operators';

export class MultiFileTranslateLoader implements TranslateLoader {
  private readonly modules: string[] = [
    'home',
    'about',
    'projects',
    'contact',
    'nav-bar',
    'not-found',
    'redirect',
    'under-maintence',
    'cookies',
  ];

  private readonly cache = new Map<string, Observable<Record<string, any>>>();

  constructor(
    private http: HttpClient,
    private prefix: string = './assets/i18n/'
  ) {}

  public getTranslation(lang: string): Observable<Record<string, any>> {
    const normalizedLang = lang.toLowerCase();
    const cached = this.cache.get(normalizedLang);
    if (cached) {
      return cached;
    }

    const requests: Observable<Record<string, any>>[] = [
      this.http.get<Record<string, any>>(`${this.prefix}${normalizedLang}.json`).pipe(catchError(() => of({}))),
      ...this.modules.map((mod) =>
        this.http.get<Record<string, any>>(`${this.prefix}${mod}/${normalizedLang}.json`).pipe(catchError(() => of({})))
      ),
    ];

    const stream$ = forkJoin(requests).pipe(
      map((translations) => translations.reduce((acc, curr) => ({ ...acc, ...curr }), {})),
      shareReplay(1)
    );

    this.cache.set(normalizedLang, stream$);
    return stream$;
  }
}
