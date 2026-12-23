import { afterRenderEffect, Component, ElementRef, inject, signal, viewChild, type WritableSignal } from '@angular/core';
import { BookingBar } from './booking-bar';
import { FacilityDialogs } from './facility-dialogs';
import { StayRoomHighlights } from './stay-room-highlights';
import { siteOrigin } from './seo';
import { royalFamilySuite, stayRoomTypes, type FacilityPhotoGallery } from './stay-rooms';

const photoInterval = 7000;
const facilityPhotoInterval = 5000;

type FacilityCardNavigation = { overflows: boolean; previous: boolean; next: boolean };

type ExperiencePhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
  position?: string;
  enhanceContrast?: boolean;
};

type ExperienceEntry = {
  title: string;
  summary?: string;
  details: readonly string[];
  photo: ExperiencePhoto & { location: string };
  additionalPhotos?: readonly ExperiencePhoto[];
};

@Component({
  selector: 'app-home',
  imports: [BookingBar, FacilityDialogs, StayRoomHighlights],
  templateUrl: './home.html',
  host: { style: 'display: block' },
})
export class Home {
  protected readonly roomTypes = stayRoomTypes;
  protected readonly conferenceGallery: FacilityPhotoGallery = {
    name: 'Conference & Meeting Facilities',
    photos: [
      { src: 'assets/conference-hall-interior.jpg', alt: 'Conference hall interior with rows of chairs, a central aisle and a raised stage', caption: 'Conference hall' },
      { src: 'assets/retreat-exterior-evening.webp', alt: 'The illuminated retreat building framed by palms at dusk', caption: 'Retreat exterior at dusk' },
    ],
  };
  protected readonly amphitheaterGallery: FacilityPhotoGallery = {
    name: 'Amphitheater',
    photos: [
      { src: 'assets/amphitheater-stage-at-night.webp', alt: 'Curved red seating beside the outdoor amphitheater stage decorated with lights at night', caption: 'Amphitheater stage at night' },
      { src: 'assets/amphitheater-seating-at-night.webp', alt: 'View from the amphitheater stage toward the red tiered seating under trees', caption: 'View of the tiered seating' },
    ],
  };
  protected readonly royalFamilySuite = royalFamilySuite;

  protected openDialog(dialog: HTMLDialogElement): void {
    dialog.showModal();
    const body = dialog.querySelector<HTMLElement>('.dialog-body');
    if (body) body.scrollTop = 0;
  }

  protected readonly restaurantPhotos = [
    { src: 'assets/lakeview-restaurant-interior-1.jpg', alt: 'Wide view of the restaurant dining room with wooden chairs, white tables and a serving counter', caption: 'A look around the dining room', width: 1920, height: 1077 },
    { src: 'assets/lakeview-restaurant-interior-2.jpg', alt: 'Restaurant tables beside broad glass windows, with handwashing facilities at the far end', caption: 'Dining beside the windows', width: 1920, height: 1077 },
    { src: 'assets/lakeview-restaurant-interior-3.jpg', alt: 'Another view of the restaurant seating and tables along the glass windows', caption: 'Space to gather over a meal', width: 1920, height: 1077 },
    { src: 'assets/lakeview-restaurant-entrance.webp', alt: 'Glass doors and windows at the Lakeview Restaurant entrance, framed by trees and palms', caption: 'Lakeview Restaurant entrance', width: 1920, height: 1282 },
    { src: 'assets/lakeview-restaurant-at-night.webp', alt: 'The illuminated Lakeview Restaurant exterior beside a red walkway and palms at night', caption: 'Lakeview Restaurant at night', width: 1920, height: 1078 },
  ];
  protected readonly currentRestaurantPhoto = signal(0);

  protected moveRestaurantPhoto(direction: number): void {
    this.currentRestaurantPhoto.update(index => (index + direction + this.restaurantPhotos.length) % this.restaurantPhotos.length);
  }

  protected readonly aboutIntroduction = 'Welcome to Mar Thoma Dhyanatheeram, Thiruvananthapuram - Kollam Diocese. Nestled on the serene Perungalam Island of Munroe Island, Kollam, Mar Thoma Dhyanatheeram is the only lakeside meditation centre of the Mar Thoma Syrian Church.';
  protected readonly experienceEntries: readonly ExperienceEntry[] = [
    {
      title: 'Explore Ashtamudi Lake',
      summary: 'Enjoy boat rides and experience Kerala’s unique backwaters.',
      details: ['A lakeside jetty is also available.'],
      photo: {
        src: 'assets/ashtamudi-boat-reflection.jpg',
        alt: 'A covered boat reflected in the calm waters of Ashtamudi Lake beneath a clear sky',
        width: 1152, height: 2048, position: '50% 52%',
        location: 'Ashtamudi', caption: 'Still waters of Ashtamudi',
      },
      additionalPhotos: [
        {
          src: 'assets/ashtamudi-covered-boat.webp',
          alt: 'A covered passenger boat on the lake with a palm-lined shore in the distance',
          width: 1600, height: 1069, position: '55% 65%', caption: 'A boat ride on the lake',
        },
        {
          src: 'assets/ashtamudi-boat-passengers.webp',
          alt: 'Passengers seated along both sides of the covered boat',
          width: 1600, height: 1069, caption: 'Guests aboard',
        },
      ],
    },
    {
      title: 'Munroe Island Boat Cruise',
      details: ['Explore Munroe Island’s backwaters on a boat cruise, including mangrove exploration.'],
      photo: {
        src: 'assets/munroe-island-boat-cruise-optimized.webp',
        alt: 'Canoe passing beneath an arch of green mangrove trees reflected in the backwaters',
        width: 1122, height: 1402, position: '50% 53%',
        location: 'Munroe Island', caption: 'Mangrove canoe ride',
      },
      additionalPhotos: [
        {
          src: 'assets/munroe-island-mangrove-visitors.jpg',
          alt: 'Visitors gathered among mangrove trees beneath the Munroe Island Elephant Mangrove Cave sign',
          width: 2048, height: 1152, position: '50% 45%', caption: 'Exploring the mangroves together',
        },
      ],
    },
    {
      title: 'Island Village Walk',
      details: ['Enjoy walks through the island villages of Munroe Island.'],
      photo: {
        src: 'assets/garden-paths.webp',
        alt: 'Paved walking paths among palm trees and lawns in the retreat gardens',
        width: 1600, height: 1063,
        location: 'Perungalam', caption: 'Retreat walking paths',
      },
      additionalPhotos: [
        {
          src: 'assets/island-village-walk-lakeside-swing-retouched.webp',
          alt: 'A wooden swing beneath coconut palms with the lake visible beyond',
          width: 1448, height: 1086, position: '55% 65%', caption: 'Wooden swing by the lake',
        },
        {
          src: 'assets/island-village-walk-lakeside-hammock.webp',
          alt: 'A rope hammock beneath coconut palms with the lake behind it',
          width: 1448, height: 1086, position: '50% 65%', caption: 'Hammock by the lake',
        },
      ],
    },
    {
      title: 'Children\u2019s Play Area',
      details: ['An outdoor play area for children in the retreat grounds.'],
      photo: {
        src: 'assets/childrens-play-area-optimized.webp',
        alt: 'Blue garden swing with a yellow and maroon frame on the lawn among coconut palms',
        width: 1536, height: 1024,
        location: 'Perungalam', caption: 'Children\u2019s play area',
      },
      additionalPhotos: [
        {
          src: 'assets/playground-slide.webp',
          alt: 'A red playground slide with blue steps and yellow rails on the lawn',
          width: 1535, height: 1025, caption: 'Playground slide',
        },
        {
          src: 'assets/playground-bench-swing.webp',
          alt: 'A brightly painted bench swing beside the lake',
          width: 1504, height: 1004, caption: 'Lakeside bench swing', enhanceContrast: true,
        },
        {
          src: 'assets/playground-swings.webp',
          alt: 'Two children riding the playground swings in the retreat garden',
          width: 1504, height: 1004, caption: 'Playground swings', enhanceContrast: true,
        },
        {
          src: 'assets/playground-basketball-hoop.webp',
          alt: 'An outdoor basketball hoop above red paving and palms in the play area',
          width: 1050, height: 1400, position: '55% 32%', caption: 'Outdoor basketball hoop',
        },
      ],
    },
    {
      title: 'Live with the nature',
      details: ['Discover the animal collection within the retreat grounds.'],
      photo: {
        src: 'assets/pets-collection-emu.webp',
        alt: 'Emu beside green fencing beneath a canopy of trees at Dhyanatheeram',
        width: 1600, height: 1200, position: '52% 75%',
        location: 'Perungalam', caption: 'Emu under the trees',
      },
      additionalPhotos: [
        {
          src: 'assets/nature-birds-in-lakeside-pond.webp',
          alt: 'Two birds swimming in a blue-rimmed pond beneath coconut palms beside the lake',
          width: 1050, height: 1400, position: '50% 65%', caption: 'Birds swimming in the pond',
        },
        {
          src: 'assets/pets-collection-emu-at-gate.webp',
          alt: 'Emu looking out from behind a blue enclosure gate',
          width: 1600, height: 1200, position: '50% 80%', caption: 'Emu at the enclosure gate',
        },
        {
          src: 'assets/nature-geese-by-lakeside-pond.webp',
          alt: 'Geese on the gravel beside the blue-rimmed lakeside pond',
          width: 1448, height: 1086, position: '50% 75%', caption: 'Geese by the lakeside pond',
        },
        {
          src: 'assets/pets-collection-emu-by-fence.webp',
          alt: 'Emu standing beside a green fence in the shaded enclosure',
          width: 1600, height: 1200, position: '55% 70%', caption: 'Emu beside the green fence',
        },
      ],
    },
    {
      title: 'Meditation & Reflection Spaces',
      details: ['Peaceful environment for spiritual renewal'],
      photo: {
        src: 'assets/meditation-center-cross.webp',
        alt: 'A stone cross beside a garden path and coconut palms at the Meditation Center',
        width: 1504, height: 1004, position: '36% 50%',
        location: 'Perungalam', caption: 'Meditation Center grounds',
      },
      additionalPhotos: [
        {
          src: 'assets/prayer-reflection-spaces-optimized.webp',
          alt: 'Red steps beneath trees beside a mural of praying hands',
          width: 937, height: 1679, position: '50% 35%', caption: 'Prayer steps',
        },
        {
          src: 'assets/steps-to-prayer-garden.webp',
          alt: 'Red garden steps beside a scripture plaque and white flowers',
          width: 1504, height: 1004, caption: 'Steps to the prayer garden',
        },
      ],
    },
    {
      title: 'Retreat Grounds',
      details: [
        'Camp, Connect and Celebrate nature.',
        'A place dedicated for learning, fellowship and spiritual renewal',
      ],
      photo: {
        src: 'assets/retreat-building-garden-view.webp',
        alt: 'Side view of the retreat building with glass balconies and white flowers in the foreground',
        width: 1600, height: 1200,
        location: 'Perungalam', caption: 'Retreat building from the garden',
      },
      additionalPhotos: [
        {
          src: 'assets/dhyanatheeram-front-daylight.webp',
          alt: 'Daytime view of the retreat entrance with red steps, white columns and palm trees',
          width: 1920, height: 1282, caption: 'Dhyanatheeram in daylight',
        },
        {
          src: 'assets/retreat-exterior-evening.webp',
          alt: 'The illuminated retreat building framed by palms at dusk',
          width: 1504, height: 1004, caption: 'Dhyanatheeram at dusk',
        },
      ],
    },
    {
      title: 'Breathtaking Surroundings',
      summary: 'Step out to calm waters, lush greenery and the beauty of nature.',
      details: ['Explore the Boat Heritage Gallery and landscaped gardens, with paved walking paths around the grounds.'],
      photo: {
        src: 'assets/ashtamudi-waterfront.webp',
        alt: 'Coconut palms and flowering gardens reflected in the calm waters of Ashtamudi Lake',
        width: 1600, height: 1063,
        location: 'Perungalam', caption: 'Ashtamudi waterfront',
      },
      additionalPhotos: [
        {
          src: 'assets/ashtamudi-canoe-and-flowers.webp',
          alt: 'A canoe on Ashtamudi Lake framed by pink flowers',
          width: 1504, height: 1004, caption: 'A quiet moment on Ashtamudi Lake',
        },
      ],
    },
  ];
  protected readonly featuredExperiences = this.experienceEntries.slice(0, 5);
  protected readonly retreatGrounds = this.experienceEntries.find(entry => entry.title === 'Retreat Grounds');
  protected readonly experienceCardPhotos: readonly (readonly ExperiencePhoto[])[] = this.experienceEntries.map(
    entry => [entry.photo, ...(entry.additionalPhotos ?? [])],
  );
  protected readonly selectedExperienceCardPhotos = signal<Readonly<Partial<Record<number, number>>>>({});
  protected readonly dialogsReady = signal(false);
  protected readonly currentSlide = signal(0);
  protected readonly previousSlide = signal(-1);
  protected readonly currentConferencePhoto = signal(0);
  protected readonly currentRoomPhoto = signal(0);
  protected readonly stayCardNavigation = signal<FacilityCardNavigation>({ overflows: false, previous: false, next: false });
  protected readonly gatherCardNavigation = signal<FacilityCardNavigation>({ overflows: false, previous: false, next: false });
  protected readonly shareUrl = new URL('/#about', siteOrigin).href;
  protected readonly socialShareLinks = [
    { name: 'WhatsApp', href: 'https://wa.me/?' + new URLSearchParams({ text: 'Discover Mar Thoma Dhyanatheeram ' + this.shareUrl }) },
    { name: 'Facebook', href: 'https://www.facebook.com/sharer/sharer.php?' + new URLSearchParams({ u: this.shareUrl }) },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/sharing/share-offsite/?' + new URLSearchParams({ url: this.shareUrl }) },
    { name: 'X', href: 'https://x.com/intent/tweet?' + new URLSearchParams({ text: 'Discover Mar Thoma Dhyanatheeram', url: this.shareUrl }) },
  ];
  protected readonly shareStatus = signal('');

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly heroImages = viewChild.required<ElementRef<HTMLDivElement>>('heroImages');
  private readonly introVideo = viewChild.required<ElementRef<HTMLVideoElement>>('introVideo');
  private readonly conferenceImages = viewChild<ElementRef<HTMLElement>>('conferenceImages');
  private readonly roomImages = viewChild<ElementRef<HTMLElement>>('roomImages');
  private readonly stayCards = viewChild<ElementRef<HTMLElement>>('stayCards');
  private readonly gatherCards = viewChild<ElementRef<HTMLElement>>('gatherCards');
  private readonly aboutShare = viewChild.required<ElementRef<HTMLDialogElement>>('aboutShare');

  constructor() {
    // Reconnect observers and timers when template updates replace queried elements.
    afterRenderEffect({
      write: (onCleanup) => onCleanup(this.initializeBrowserBehavior()),
    });
    afterRenderEffect({
      write: (onCleanup) => onCleanup(this.observeIntroVideo(this.introVideo().nativeElement)),
    });
    afterRenderEffect({
      write: (onCleanup) => {
        const photos = this.conferenceImages()?.nativeElement;
        if (photos) onCleanup(this.observeFacilityPhotos(photos, this.currentConferencePhoto));
      },
    });
    afterRenderEffect({
      write: (onCleanup) => {
        const photos = this.roomImages()?.nativeElement;
        if (photos) onCleanup(this.observeFacilityPhotos(photos, this.currentRoomPhoto));
      },
    });
    afterRenderEffect({
      write: (onCleanup) => {
        const cleanups: (() => void)[] = [];
        const stay = this.stayCards()?.nativeElement;
        const gather = this.gatherCards()?.nativeElement;
        if (stay) cleanups.push(this.observeCardTrack(stay, (state) => this.stayCardNavigation.set(state)));
        if (gather) cleanups.push(this.observeCardTrack(gather, (state) => this.gatherCardNavigation.set(state)));
        onCleanup(() => cleanups.forEach((cleanup) => cleanup()));
      },
    });
  }

  protected scrollFacilityCards(track: HTMLElement, direction: -1 | 1): void {
    const maximum = Math.max(0, track.scrollWidth - track.clientWidth);
    if (maximum <= 1) return;

    const start = track.getBoundingClientRect().left + track.clientLeft;
    const positions = Array.from(track.querySelectorAll<HTMLElement>(':scope > .facility-card'))
      .map((card) => Math.min(maximum, Math.max(0, card.getBoundingClientRect().left - start + track.scrollLeft)));
    const target = direction > 0
      ? positions.find((position) => position > track.scrollLeft + 1) ?? maximum
      : positions.reverse().find((position) => position < track.scrollLeft - 1) ?? 0;
    track.scrollTo({
      left: target,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    });
  }

  private observeCardTrack(track: HTMLElement, update: (state: FacilityCardNavigation) => void): () => void {
    const listeners = new AbortController();
    let previous: FacilityCardNavigation | undefined;
    const sync = () => {
      const maximum = track.scrollWidth - track.clientWidth;
      const state = {
        overflows: maximum > 1,
        previous: maximum > 1 && track.scrollLeft > 1,
        next: maximum > 1 && track.scrollLeft < maximum - 1,
      };
      if (!previous || state.overflows !== previous.overflows || state.previous !== previous.previous || state.next !== previous.next) {
        previous = state;
        update(state);
      }
    };
    track.addEventListener('scroll', sync, { passive: true, signal: listeners.signal });
    const observer = new ResizeObserver(sync);
    observer.observe(track);
    Array.from(track.children).forEach((card) => observer.observe(card));
    sync();

    return () => {
      listeners.abort();
      observer.disconnect();
    };
  }

  protected showShare(): void {
    this.shareStatus.set('');
    this.openDialog(this.aboutShare().nativeElement);
  }

  protected async copyShareUrl(input: HTMLInputElement): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.shareUrl);
      this.shareStatus.set('Link copied. Ready to share.');
    } catch {
      this.shareStatus.set('Copy the selected link to share it.');
      if (this.aboutShare().nativeElement.open) {
        input.focus();
        input.select();
      }
    }
  }

  private observeIntroVideo(video: HTMLVideoElement): () => void {
    const listeners = new AbortController();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let inView = false;

    const syncPlayback = () => {
      if (!inView || document.hidden || reducedMotion.matches) {
        video.pause();
        return;
      }
      video.muted = true;
      void video.play().catch(() => {
        // The poster remains visible if the browser blocks autoplay.
      });
    };

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      syncPlayback();
    });
    observer.observe(video);
    document.addEventListener('visibilitychange', syncPlayback, { signal: listeners.signal });
    reducedMotion.addEventListener('change', syncPlayback, { signal: listeners.signal });

    return () => {
      observer.disconnect();
      listeners.abort();
      video.pause();
    };
  }

  private observeFacilityPhotos(container: HTMLElement, currentPhoto: WritableSignal<number>): () => void {
    const listeners = new AbortController();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const slides = Array.from(container.querySelectorAll('img'));
    let inView = false;
    let timer: number | undefined;

    const syncRotation = () => {
      window.clearInterval(timer);
      if (!inView || document.hidden || reducedMotion.matches || slides.length < 2) return;
      timer = window.setInterval(() => {
        const next = (currentPhoto() + 1) % slides.length;
        if (slides[next].complete && slides[next].naturalWidth > 0) {
          currentPhoto.set(next);
        }
      }, facilityPhotoInterval);
    };
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting && entry.intersectionRatio >= 0.25;
      syncRotation();
    }, { threshold: [0, 0.25] });
    observer.observe(container);
    reducedMotion.addEventListener('change', syncRotation, { signal: listeners.signal });
    document.addEventListener('visibilitychange', syncRotation, { signal: listeners.signal });

    return () => {
      observer.disconnect();
      listeners.abort();
      window.clearInterval(timer);
    };
  }

  protected openExperience(dialog: HTMLDialogElement, index: number): void {
    this.openDialog(dialog);
    const body = dialog.querySelector<HTMLElement>('.dialog-body');
    const card = dialog.querySelector<HTMLElement>('#experience-card-' + index);
    if (!body || !card) return;

    card.focus({ preventScroll: true });
    body.scrollTop += card.getBoundingClientRect().top - body.getBoundingClientRect().top;
  }

  protected selectExperienceCardPhoto(experienceIndex: number, photoIndex: number): void {
    this.selectedExperienceCardPhotos.update(selection => ({ ...selection, [experienceIndex]: photoIndex }));
  }

  private initializeBrowserBehavior(): () => void {
    const listeners = new AbortController();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const heroSlides = Array.from(this.heroImages().nativeElement.querySelectorAll('img'));
    const dialog = this.aboutShare().nativeElement;
    let heroTimer: number | undefined;

    const syncHeroRotation = () => {
      window.clearInterval(heroTimer);
      if (!reducedMotion.matches) {
        heroTimer = window.setInterval(() => this.advanceHeroPhoto(heroSlides), photoInterval);
      }
    };
    reducedMotion.addEventListener('change', syncHeroRotation, { signal: listeners.signal });
    syncHeroRotation();

    const revealObserver = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    }, { threshold: 0.12 });
    this.host.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

    this.dialogsReady.set(typeof dialog.showModal === 'function');

    return () => {
      listeners.abort();
      revealObserver.disconnect();
      window.clearInterval(heroTimer);
    };
  }

  private advanceHeroPhoto(slides: HTMLImageElement[]): void {
    if (document.hidden || document.getElementById('startup-loader')) return;

    const current = this.currentSlide();
    for (let offset = 1; offset < slides.length; offset += 1) {
      const next = (current + offset) % slides.length;
      if (!slides[next].complete || slides[next].naturalWidth === 0) continue;
      this.previousSlide.set(current);
      this.currentSlide.set(next);
      return;
    }
  }
}
