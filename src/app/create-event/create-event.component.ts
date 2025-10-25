import { Component } from '@angular/core';
import { EventService } from '../event.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-event',
  templateUrl: './create-event.component.html',
  styleUrls: ['./create-event.component.css']
})
export class CreateEventComponent {
  event = { title: '', date: '', location: '', img: '', amount: '' };

  constructor(private eventService: EventService, private router: Router) {}

  createEvent() {
    this.eventService.createEvent(this.event);
    this.router.navigate(['/events']);
  }
}
