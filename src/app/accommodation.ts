import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BookingBar } from './booking-bar';
import { FacilityDialogs } from './facility-dialogs';
import { royalFamilySuite, stayRoomTypes } from './stay-rooms';

@Component({
  selector: 'app-accommodation',
  imports: [RouterLink, BookingBar, FacilityDialogs],
  templateUrl: './accommodation.html',
  styleUrl: './accommodation.css',
})
export class Accommodation {
  protected readonly rooms = [...stayRoomTypes.slice(0, 3), royalFamilySuite, ...stayRoomTypes.slice(3)];
}
