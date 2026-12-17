import { Component, ElementRef, signal, viewChild } from '@angular/core';
import { StayRoomHighlights } from './stay-room-highlights';
import type { FacilityPhotoGallery, StayRoomDetails } from './stay-rooms';

@Component({
  selector: 'app-facility-dialogs',
  imports: [StayRoomHighlights],
  templateUrl: './facility-dialogs.html',
})
export class FacilityDialogs {
  protected readonly selectedRoomDetails = signal<StayRoomDetails | null>(null);
  protected readonly selectedFacilityGallery = signal<FacilityPhotoGallery | null>(null);
  protected readonly selectedFacilityPhoto = signal(0);

  private readonly roomDetails = viewChild.required<ElementRef<HTMLDialogElement>>('roomDetails');
  private readonly facilityGallery = viewChild.required<ElementRef<HTMLDialogElement>>('facilityGallery');

  openRoomDetails(room: StayRoomDetails): void {
    this.selectedRoomDetails.set(room);
    this.openDialog(this.roomDetails().nativeElement);
  }

  openGallery(gallery: FacilityPhotoGallery): void {
    this.selectedFacilityGallery.set(gallery);
    this.selectedFacilityPhoto.set(0);
    this.openDialog(this.facilityGallery().nativeElement);
  }

  protected moveFacilityGalleryPhoto(direction: number, count: number): void {
    this.selectedFacilityPhoto.update(index => (index + direction + count) % count);
  }

  private openDialog(dialog: HTMLDialogElement): void {
    dialog.showModal();
    const body = dialog.querySelector<HTMLElement>('.dialog-body');
    if (body) body.scrollTop = 0;
  }
}
