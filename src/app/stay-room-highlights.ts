import { NgTemplateOutlet } from '@angular/common';
import { Component, input } from '@angular/core';
import type { StayRoomDetails } from './stay-rooms';

@Component({
  selector: 'app-stay-room-highlights',
  imports: [NgTemplateOutlet],
  templateUrl: './stay-room-highlights.html',
  host: { style: 'display: contents' },
})
export class StayRoomHighlights {
  readonly details = input.required<StayRoomDetails>();
}
