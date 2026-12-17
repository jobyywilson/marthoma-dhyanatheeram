import { Component, DestroyRef, inject, signal } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-inauguration',
  templateUrl: './inauguration.html',
  styleUrl: './inauguration.css',
  host: { '(document:keydown)': 'onSpace($event)' },
})
export class Inauguration {
  protected readonly cutting = signal(false);

  private readonly router = inject(Router);
  private launchTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearTimeout(this.launchTimer));
  }

  protected onSpace(event: KeyboardEvent): void {
    if (
      event.key !== ' ' || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
      (event.target instanceof HTMLElement && event.target.closest('button, a, input, textarea, select, [contenteditable]'))
    ) {
      return;
    }
    event.preventDefault();
    if (!event.repeat) this.cutRibbon();
  }

  protected cutRibbon(): void {
    if (this.cutting()) return;
    this.cutting.set(true);

    const delay = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 2800;
    this.launchTimer = setTimeout(() => {
      void this.router.navigateByUrl('/', { replaceUrl: true, info: 'inauguration-launch' });
    }, delay);
  }
}
