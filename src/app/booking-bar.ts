import { afterNextRender, Component, computed, signal } from '@angular/core';

function localDate(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function followingDay(value: string): string {
  const date = new Date(`${value}T12:00:00`);
  date.setDate(date.getDate() + 1);
  return localDate(date);
}

@Component({
  selector: 'app-booking-bar',
  templateUrl: './booking-bar.html',
  styleUrl: './booking-bar.css',
})
export class BookingBar {
  protected readonly today = signal(localDate(new Date()));
  protected readonly checkin = signal(this.today());
  protected readonly checkout = signal(followingDay(this.today()));
  protected readonly adults = signal('2');
  protected readonly children = signal('0');
  protected readonly choosing = signal<'checkin' | 'checkout'>('checkin');
  protected readonly draftCheckin = signal(this.checkin());
  protected readonly draftCheckout = signal<string | null>(this.checkout());
  protected readonly hoveredDate = signal<string | null>(null);
  protected readonly rangeEnd = computed(() => this.draftCheckout() ?? this.hoveredDate());
  protected readonly month = signal(this.today().slice(0, 7) + '-01');
  protected readonly weekdays = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  protected readonly canGoBack = computed(() => this.month().slice(0, 7) > this.today().slice(0, 7));
  protected readonly nights = computed(() => {
    const end = this.draftCheckout();
    if (!end) return 0;
    return Math.round((Date.parse(`${end}T00:00:00Z`) - Date.parse(`${this.draftCheckin()}T00:00:00Z`)) / 86400000);
  });
  protected readonly months = computed(() => [0, 1].map(offset => {
    const first = new Date(`${this.month()}T12:00:00`);
    first.setMonth(first.getMonth() + offset);
    const start = new Date(first);
    start.setDate(1 - first.getDay());
    return {
      value: localDate(first),
      label: first.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' }),
      days: Array.from({ length: 42 }, (_, index) => {
        const day = new Date(start);
        day.setDate(start.getDate() + index);
        const value = localDate(day);
        return {
          value,
          number: day.getDate(),
          outside: day.getMonth() !== first.getMonth(),
          disabled: value < this.today(),
          label: day.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }),
        };
      }),
    };
  }));

  protected displayDate(value: string): string {
    return new Date(`${value}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  }

  protected openCalendar(kind: 'checkin' | 'checkout', dialog: HTMLDialogElement): void {
    const today = localDate(new Date());
    this.today.set(today);
    if (this.checkin() < today) this.updateCheckin(today);
    this.draftCheckin.set(this.checkin());
    this.draftCheckout.set(this.checkout());
    this.hoveredDate.set(null);
    this.choosing.set(kind);
    this.month.set((kind === 'checkin' ? this.checkin() : this.checkout()).slice(0, 7) + '-01');
    dialog.showModal();
  }

  protected changeMonth(offset: number): void {
    if (offset < 0 && !this.canGoBack()) return;
    const date = new Date(`${this.month()}T12:00:00`);
    date.setMonth(date.getMonth() + offset);
    this.month.set(localDate(date));
    this.hoveredDate.set(null);
  }

  protected chooseDate(value: string): void {
    if (value < this.today()) return;
    this.hoveredDate.set(null);
    if (this.choosing() === 'checkin' || value <= this.draftCheckin()) {
      this.draftCheckin.set(value);
      this.draftCheckout.set(null);
      this.choosing.set('checkout');
    } else {
      this.draftCheckout.set(value);
      this.choosing.set('checkin');
    }
  }

  protected previewDate(value: string): void {
    this.hoveredDate.set(this.choosing() === 'checkout' && value > this.draftCheckin() ? value : null);
  }

  protected applyDates(dialog: HTMLDialogElement): void {
    const end = this.draftCheckout();
    if (!end || end <= this.draftCheckin() || this.draftCheckin() < this.today()) return;
    this.checkin.set(this.draftCheckin());
    this.checkout.set(end);
    dialog.close();
  }

  protected moveDay(event: KeyboardEvent, dialog: HTMLDialogElement): void {
    const offsets: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    const offset = offsets[event.key];
    if (!offset) return;
    event.preventDefault();
    const buttons = Array.from(dialog.querySelectorAll<HTMLButtonElement>('.calendar-day'));
    const index = buttons.indexOf(event.target as HTMLButtonElement);
    const next = buttons[index + offset];
    if (next && !next.disabled) next.focus();
  }

  constructor() {
    afterNextRender(() => {
      const today = localDate(new Date());
      this.today.set(today);
      if (this.checkin() < today) this.updateCheckin(today);
    });
  }

  protected updateCheckin(value: string): void {
    if (!value) return;
    this.checkin.set(value);
    if (this.checkout() <= value) this.checkout.set(followingDay(value));
  }
}
