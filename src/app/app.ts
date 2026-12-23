import { DOCUMENT, ViewportScroller } from '@angular/common';
import { afterNextRender, afterRenderEffect, Component, DestroyRef, ElementRef, inject, signal, viewChild } from '@angular/core';
import { Seo } from './seo';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  host: {
    '(document:keydown.escape)': 'closeMenuOnEscape()',
    '[class.inauguration-arrival]': 'inaugurationArrival()',
  },
})
export class SiteShell {
  protected readonly scrolled = signal(false);
  protected readonly whatsappVisible = signal(false);
  protected readonly interiorPage = signal(false);
  protected readonly inaugurationPage = signal(false);
  protected readonly inaugurationArrival = signal(false);
  protected readonly menuOpen = signal(false);
  protected readonly year = signal(new Date().getFullYear());

  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);
  private readonly seo = inject(Seo);
  private readonly siteHeader = viewChild<ElementRef<HTMLElement>>('siteHeader');
  private readonly menuButton = viewChild<ElementRef<HTMLButtonElement>>('menuButton');

  constructor() {
    afterNextRender(() => this.document.dispatchEvent(new Event('startup-rendered')));
    inject(ViewportScroller).setOffset(() => [0, (this.siteHeader()?.nativeElement.offsetHeight ?? 72) + 12]);
    const navigation = this.router.events.subscribe((event) => {
      if (!(event instanceof NavigationEnd)) return;
      this.inaugurationArrival.set(this.router.currentNavigation()?.extras.info === 'inauguration-launch');
      const page = this.router.routerState.snapshot.root.firstChild;
      this.interiorPage.set(page?.routeConfig?.path !== '');
      this.inaugurationPage.set(page?.data['inauguration'] === true);
      const description = page?.data['description'];
      if (typeof description === 'string') this.seo.update(page?.title ?? 'Mar Thoma Dhyanatheeram', description, page?.data['canonicalPath'] ?? '/', page?.data['noindex'] === true);
      this.setMenuOpen(false);
    });
    this.destroyRef.onDestroy(() => {
      navigation.unsubscribe();
      this.document.body.classList.remove('menu-open');
    });
    afterRenderEffect({
      write: (onCleanup) => {
        this.siteHeader();
        const interiorPage = this.interiorPage();
        const listeners = new AbortController();
        const syncHeader = () => {
          this.scrolled.set(window.scrollY > 36);
          const hero = this.document.getElementById('home');
          this.whatsappVisible.set(interiorPage || !!hero && hero.getBoundingClientRect().bottom < window.innerHeight);
        };
        syncHeader();
        this.year.set(new Date().getFullYear());
        window.addEventListener('scroll', syncHeader, { passive: true, signal: listeners.signal });
        window.addEventListener('resize', syncHeader, { passive: true, signal: listeners.signal });
        onCleanup(() => listeners.abort());
      },
    });
  }

  protected toggleMenu(): void {
    this.setMenuOpen(!this.menuOpen());
  }

  protected onNavClick(event: MouseEvent): void {
    if (event.target instanceof Element && event.target.closest('a')) this.setMenuOpen(false);
  }

  protected closeMenuOnEscape(): void {
    if (!this.menuOpen()) return;
    this.setMenuOpen(false);
    this.menuButton()?.nativeElement.focus();
  }

  private setMenuOpen(open: boolean): void {
    this.menuOpen.set(open);
    this.document.body.classList.toggle('menu-open', open);
  }
}
