import { NgTemplateOutlet } from '@angular/common';
import { afterRenderEffect, Component, ElementRef, inject, signal, viewChild, type WritableSignal } from '@angular/core';
import { siteOrigin } from './seo';

const photoInterval = 7000;
const experiencePhotoInterval = 7000;
const facilityPhotoInterval = 5000;

const privateRoomFeatures = [
  'Private balcony',
  'Lake-facing views',
  'Outdoor seating',
  'Scenic surroundings',
  'Complimentary breakfast',
] as const;

const privateRoomFacilities = [
  'Lift access',
  'Comfortable air-conditioned rooms',
  'Modern attached bathrooms',
  'LED Smart TV',
  'Free Wi-Fi',
  'Electric kettle',
  'Tea and coffee-making facilities',
  'Telephone',
  'Charging points',
  'Reading lights',
  'Wardrobe',
  'Luggage rack',
  'Dressing table with mirror',
  '24-hour hot and cold water',
  'Fresh towels and toiletries',
] as const;

type FacilityCardNavigation = { overflows: boolean; previous: boolean; next: boolean };

type StayRoomDetails = {
  name: string;
  description: string;
  cardSummary?: string;
  climate?: string;
  bed?: string;
  floor?: string;
  view?: string;
  variants?: readonly { name: string; capacity: number }[];
  amenities: readonly string[];
  features?: readonly string[];
  facilities?: readonly string[];
};

type FacilityPhotoGallery = {
  name: string;
  photos: readonly { src: string; alt: string; caption: string }[];
};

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
  cardPhoto?: ExperiencePhoto;
  additionalPhotos?: readonly ExperiencePhoto[];
};

@Component({
  selector: 'app-home',
  imports: [NgTemplateOutlet],
  templateUrl: './home.html',
  host: { style: 'display: block' },
})
export class Home {
  protected readonly roomTypes: readonly (StayRoomDetails & FacilityPhotoGallery)[] = [

    {
      name: 'Deluxe Rooms', climate: 'AC', bed: 'Queen bed', floor: 'First floor',
      description: 'An air-conditioned room on the first floor with a queen bed and a private balcony.',
      amenities: [],
      features: privateRoomFeatures.filter(feature => feature !== 'Lake-facing views'),
      facilities: privateRoomFacilities,
      photos: [
        { src: 'assets/deluxe-room-1.jpg', alt: 'Deluxe room with a double bed, air conditioning, curtained window and wall-mounted TV', caption: 'Deluxe room' },
        { src: 'assets/deluxe-room-2.jpg', alt: 'TV, wardrobe and desk in the Deluxe room', caption: 'TV, wardrobe & desk' },
      ],
    },
    {
      name: 'Premium Suite', climate: 'AC', bed: 'Queen bed', view: 'Lake-view balcony',
      cardSummary: 'An air-conditioned suite with a queen bed, guest lounge and lake-view balcony.',
      description: 'An air-conditioned suite with a queen bed, a guest lounge, a lake-view balcony and a spacious attached bathroom.',
      amenities: [],
      features: [...privateRoomFeatures, 'Visiting room (guest lounge)'],
      facilities: privateRoomFacilities,
      photos: [
        { src: 'assets/premium-room-1.jpg', alt: 'Premium Suite double bed with white linen, wooden headboard and kettle', caption: 'Premium Suite' },
        { src: 'assets/premium-room-2.jpg', alt: 'Another view of the Premium Suite double bed and bedside tea and coffee facilities', caption: 'A closer look inside' },
        { src: 'assets/premium-bathroom.jpg', alt: 'Premium Suite attached bathroom with shower fittings, toilet and washbasin', caption: 'Attached bathroom' },
        { src: 'assets/room-balcony-lake-view.jpg', alt: 'View from the room balcony across coconut palms towards Ashtamudi Lake', caption: 'Balcony lake view' },
        { src: 'assets/guest-lounge.jpg', alt: 'Premium Suite guest lounge with cushioned wooden chairs, a large table and curtained windows', caption: 'Guest lounge' },
        { src: 'assets/guest-lounge-table.webp', alt: 'Cushioned wooden chairs around a glass-topped table in the Premium Suite guest lounge', caption: 'Guest lounge seating' },
      ],
    },
    {
      name: 'Super Deluxe Room', climate: 'AC', floor: 'Second floor', view: 'Wide lake view',
      description: 'An air-conditioned room on the second floor with a wide view of the lake.',
      amenities: [],
      features: [...privateRoomFeatures.filter(feature => feature !== 'Lake-facing views'), 'Wide view of the lake'],
      facilities: privateRoomFacilities,
      photos: [{ src: 'assets/super-deluxe-room.jpg', alt: 'Super Deluxe Room with a white-linen bed, wooden headboard and tea and coffee facilities', caption: 'Super Deluxe Room' }],
    },
    {
      name: 'Dormitory', climate: 'AC & non-AC options',
      description: 'Group accommodation with AC and non-AC dormitories. Each has a wardrobe, a long mirror and two attached bathrooms.',
      variants: [{ name: 'AC', capacity: 25 }, { name: 'Non-AC', capacity: 50 }],
      amenities: ['Wardrobe', 'Long mirror', 'Two attached bathrooms per dormitory', 'Lift access'],
      photos: [
        { src: 'assets/non-ac-dormitory.jpg', alt: 'Non-AC dormitory with multiple wooden single beds, red bedding and a curtained window', caption: 'Non-AC Dormitory' },
      ],
    },
  ];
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
  protected readonly selectedFacilityGallery = signal<FacilityPhotoGallery>(this.roomTypes[0]);
  protected readonly selectedFacilityPhoto = signal(0);
  protected readonly royalFamilySuite: StayRoomDetails & FacilityPhotoGallery = {
    name: 'Royal Family Suite',
    photos: [{ src: 'assets/royal-family-suite.jpg', alt: 'Royal Family Suite with a bed, wardrobe with mirror, desk and wall-mounted television', caption: 'Royal Family Suite' }],
    description: 'A two-room family suite for four guests, with two extra beds available.',
    amenities: ['Sleeps 4 guests', '2 extra beds available'],
    features: ['Two rooms', ...privateRoomFeatures],
    facilities: privateRoomFacilities,
  };
  protected readonly selectedRoomDetails = signal<StayRoomDetails | null>(null);

  protected openDialog(dialog: HTMLDialogElement): void {
    dialog.showModal();
    const body = dialog.querySelector<HTMLElement>('.dialog-body');
    if (body) body.scrollTop = 0;
  }

  protected openRoomDetails(dialog: HTMLDialogElement, room: StayRoomDetails): void {
    this.selectedRoomDetails.set(room);
    this.openDialog(dialog);
  }

  protected openFacilityGallery(dialog: HTMLDialogElement, gallery: FacilityPhotoGallery): void {
    this.selectedFacilityGallery.set(gallery);
    this.selectedFacilityPhoto.set(0);
    this.openDialog(dialog);
  }

  protected moveFacilityGalleryPhoto(direction: number): void {
    const count = this.selectedFacilityGallery().photos.length;
    this.selectedFacilityPhoto.update(index => (index + direction + count) % count);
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

  protected readonly aboutIntroduction = 'Welcome to Mar Thoma Dhyanatheeram, nestled on the serene Perungalam Island in Munroe Island, Kollam. Mar Thoma Dhyanatheeram is the only lakeside meditation centre of the Mar Thoma Syrian Church.';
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
      title: 'Retreat Grounds',
      details: ['The landscaped entrance to Mar Thoma Dhyanatheeram.'],
      photo: {
        src: 'assets/dhyanatheeram-front-daylight.webp',
        alt: 'Daytime view of the retreat entrance with red steps, white columns and palm trees',
        width: 1920, height: 1282,
        location: 'Perungalam', caption: 'Dhyanatheeram in daylight',
      },
      cardPhoto: {
        src: 'assets/dhyanatheeram-building-enhanced-optimized.webp',
        alt: 'Daytime view of the retreat building from the courtyard and fountain',
        width: 978, height: 1608, caption: 'Dhyanatheeram in daylight',
      },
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
    {
      title: 'Pets Collection',
      details: ['Discover the animal collection within the retreat grounds.'],
      photo: {
        src: 'assets/pets-collection-optimized.webp',
        alt: 'Emu in a fenced enclosure shaded by coconut palms at Dhyanatheeram',
        width: 1536, height: 1024, position: '65% 50%',
        location: 'Perungalam', caption: 'Pets collection',
      },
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
      title: 'Prayer & Reflection Spaces',
      details: ['Peaceful environment for spiritual renewal'],
      photo: {
        src: 'assets/prayer-reflection-spaces-optimized.webp',
        alt: 'Red steps beneath trees beside a mural of praying hands',
        width: 937, height: 1679, position: '50% 35%',
        location: 'Perungalam', caption: 'Prayer steps',
      },
      additionalPhotos: [
        {
          src: 'assets/steps-to-prayer-garden.webp',
          alt: 'Red garden steps beside a scripture plaque and white flowers',
          width: 1504, height: 1004, caption: 'Steps to the prayer garden',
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
    },
    {
      title: 'Meditation Center',
      details: ['A Meditation Center set in peaceful natural surroundings.'],
      photo: {
        src: 'assets/meditation-center-cross.webp',
        alt: 'A stone cross beside a garden path and coconut palms at the Meditation Center',
        width: 1504, height: 1004, position: '36% 50%',
        location: 'Perungalam', caption: 'Meditation Center grounds',
      },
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
      ],
    },
  ];
  protected readonly experienceCardPhotos: readonly (readonly ExperiencePhoto[])[] = this.experienceEntries.map(
    entry => [entry.cardPhoto ?? entry.photo, ...(entry.additionalPhotos ?? [])],
  );
  protected readonly selectedExperienceCardPhotos = signal<Readonly<Partial<Record<number, number>>>>({});
  protected readonly dialogsReady = signal(false);
  protected readonly currentSlide = signal(0);
  protected readonly previousSlide = signal(-1);
  protected readonly currentExperiencePhoto = signal(0);
  protected readonly previousExperiencePhoto = signal(-1);
  protected readonly experienceAnnouncement = signal('');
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
  private readonly experienceImages = viewChild.required<ElementRef<HTMLDivElement>>('experienceImages');
  private readonly experienceCarousel = viewChild.required<ElementRef<HTMLElement>>('experienceCarousel');
  private selectExperienceEntry?: (index: number, manual: boolean, focusIndicator?: boolean) => void;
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
      write: (onCleanup) => onCleanup(this.observeExperienceCarousel(
        this.experienceCarousel().nativeElement, this.experienceImages().nativeElement,
      )),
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

  protected selectExperience(index: number): void {
    this.selectExperienceEntry?.(index, true);
  }

  protected selectExperienceCardPhoto(experienceIndex: number, photoIndex: number): void {
    this.selectedExperienceCardPhotos.update(selection => ({ ...selection, [experienceIndex]: photoIndex }));
  }

  private observeExperienceCarousel(carousel: HTMLElement, images: HTMLElement): () => void {
    const listeners = new AbortController();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const slides = Array.from(images.querySelectorAll('img'));
    const indicators = Array.from(carousel.querySelectorAll<HTMLButtonElement>('.experience-dot'));
    let inView = false;
    let focused = carousel.contains(document.activeElement) && document.activeElement instanceof Element && document.activeElement.matches(':focus-visible');
    let pressedPointer: number | undefined;
    let gesture: { id: number; x: number; y: number; axis: 'pending' | 'horizontal' | 'vertical' } | undefined;
    let pending = false;
    let selectionVersion = 0;
    let timer: number | undefined;

    const syncRotation = () => {
      window.clearTimeout(timer);
      if (listeners.signal.aborted || !inView || document.hidden || reducedMotion.matches || focused || pressedPointer !== undefined || pending || this.host.querySelector('dialog[open]')) return;
      timer = window.setTimeout(() => select(this.currentExperiencePhoto() + 1, false), experiencePhotoInterval);
    };
    const select = (index: number, manual: boolean, focusIndicator = false) => {
      const next = (index + slides.length) % slides.length;
      const version = ++selectionVersion;
      window.clearTimeout(timer);
      pending = true;
      const commit = () => {
        if (listeners.signal.aborted || version !== selectionVersion) return;
        pending = false;
        if (!manual && (!inView || document.hidden || reducedMotion.matches || focused || pressedPointer !== undefined || this.host.querySelector('dialog[open]'))) {
          syncRotation();
          return;
        }
        if (next !== this.currentExperiencePhoto()) {
          this.previousExperiencePhoto.set(this.currentExperiencePhoto());
          this.currentExperiencePhoto.set(next);
        }
        this.experienceAnnouncement.set(manual ? `${this.experienceEntries[next].title}. ${next + 1} of ${slides.length}.` : '');
        if (focusIndicator) indicators[next]?.focus({ preventScroll: true });
        syncRotation();
      };
      const photo = slides[next];
      if (photo.complete && photo.naturalWidth > 0) {
        commit();
      } else {
        photo.loading = 'eager';
        void photo.decode().then(commit, () => {
          if (listeners.signal.aborted || version !== selectionVersion) return;
          pending = false;
          if (manual) this.experienceAnnouncement.set('Unable to load that experience photo.');
          syncRotation();
        });
      }
    };
    this.selectExperienceEntry = select;
    this.host.addEventListener('close', syncRotation, { capture: true, signal: listeners.signal });

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting && entry.intersectionRatio >= 0.15;
      syncRotation();
    }, { threshold: [0, 0.15] });
    observer.observe(carousel);
    reducedMotion.addEventListener('change', syncRotation, { signal: listeners.signal });
    document.addEventListener('visibilitychange', syncRotation, { signal: listeners.signal });
    carousel.addEventListener('focusin', (event) => {
      focused = event.target instanceof Element && event.target.matches(':focus-visible');
      syncRotation();
    }, { signal: listeners.signal });
    carousel.addEventListener('focusout', (event) => {
      focused = event.relatedTarget instanceof Element && carousel.contains(event.relatedTarget) && event.relatedTarget.matches(':focus-visible');
      syncRotation();
    }, { signal: listeners.signal });
    carousel.addEventListener('keydown', (event) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || window.getSelection()?.toString()) return;
      const target = event.target;
      if (!(target instanceof HTMLElement) || target.closest('input, textarea, select, [contenteditable]')) return;
      let next: number;
      switch (event.key) {
        case 'ArrowLeft': next = this.currentExperiencePhoto() - 1; break;
        case 'ArrowRight': next = this.currentExperiencePhoto() + 1; break;
        case 'Home': next = 0; break;
        case 'End': next = slides.length - 1; break;
        default: return;
      }
      event.preventDefault();
      select(next, true, !!target.closest('.experience-dot'));
    }, { signal: listeners.signal });
    carousel.addEventListener('pointerdown', (event) => {
      focused = false;
      if (!event.isPrimary) {
        gesture = undefined;
        pressedPointer = undefined;
        syncRotation();
        return;
      }
      pressedPointer = event.pointerId;
      syncRotation();
      const target = event.target;
      if (event.pointerType === 'mouse' || !(target instanceof Element) || !target.closest('[data-experience-swipe]') || target.closest('button, a, input, textarea, select') || window.getSelection()?.toString()) return;
      gesture = { id: event.pointerId, x: event.clientX, y: event.clientY, axis: 'pending' };
    }, { signal: listeners.signal });
    carousel.addEventListener('pointermove', (event) => {
      if (!gesture || gesture.id !== event.pointerId) return;
      if (window.getSelection()?.toString()) {
        gesture = undefined;
        return;
      }
      const dx = Math.abs(event.clientX - gesture.x);
      const dy = Math.abs(event.clientY - gesture.y);
      if (gesture.axis === 'pending' && Math.max(dx, dy) >= 12) {
        if (dx > dy * 1.25) gesture.axis = 'horizontal';
        else if (dy > dx * 1.25) gesture.axis = 'vertical';
      }
      if (gesture.axis === 'horizontal') {
        if (!carousel.hasPointerCapture(event.pointerId)) carousel.setPointerCapture(event.pointerId);
        if (event.cancelable) event.preventDefault();
      }
    }, { signal: listeners.signal });
    const finishPointer = (event: PointerEvent) => {
      if (pressedPointer !== event.pointerId) return;
      const swipe = gesture;
      gesture = undefined;
      pressedPointer = undefined;
      if (carousel.hasPointerCapture(event.pointerId)) carousel.releasePointerCapture(event.pointerId);
      const dx = swipe ? event.clientX - swipe.x : 0;
      const dy = swipe ? event.clientY - swipe.y : 0;
      if (event.type === 'pointerup' && swipe?.axis === 'horizontal' && Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.25 && !window.getSelection()?.toString()) {
        select(this.currentExperiencePhoto() + (dx < 0 ? 1 : -1), true);
      } else {
        syncRotation();
      }
    };
    window.addEventListener('pointerup', finishPointer, { signal: listeners.signal });
    window.addEventListener('pointercancel', finishPointer, { signal: listeners.signal });
    carousel.addEventListener('lostpointercapture', (event) => {
      // Ignore capture transfers bubbling from the original touch target.
      if (event.target === carousel) finishPointer(event);
    }, { signal: listeners.signal });

    return () => {
      listeners.abort();
      observer.disconnect();
      window.clearTimeout(timer);
      selectionVersion += 1;
      if (pressedPointer !== undefined && carousel.hasPointerCapture(pressedPointer)) carousel.releasePointerCapture(pressedPointer);
      if (this.selectExperienceEntry === select) this.selectExperienceEntry = undefined;
    };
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
    if (document.hidden) return;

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
