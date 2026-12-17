import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FacilityDialogs } from './facility-dialogs';
import { royalFamilySuite, stayRoomTypes } from './stay-rooms';

@Component({
  selector: 'app-accommodation',
  imports: [RouterLink, FacilityDialogs],
  templateUrl: './accommodation.html',
  styleUrl: './accommodation.css',
})
export class Accommodation {
  protected readonly rooms = [...stayRoomTypes.slice(0, 2), royalFamilySuite, ...stayRoomTypes.slice(2)];
}
