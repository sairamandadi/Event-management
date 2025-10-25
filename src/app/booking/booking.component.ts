import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { EventService } from '../event.service';

@Component({
  selector: 'app-booking',
  templateUrl: './booking.component.html',
  styleUrls: ['./booking.component.css']
})
export class BookingComponent implements OnInit {
  event: any;
  tickets: number = 1;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private eventService: EventService
  ) {}

  ngOnInit() {
    const eventId = this.route.snapshot.paramMap.get('id');
    this.event = this.eventService.getEventById(eventId);
  }

  confirmBooking() {
    const booking = {
      id: Date.now().toString(),
      eventTitle: this.event.title,
      date: this.event.date,
      location: this.event.location,
      img: this.event.img,
      amount: this.event.amount,
      quantity: this.tickets,
      status: 'Confirmed'
    };

    // Save to localStorage
    const stored = localStorage.getItem('bookedTickets');
    const bookings = stored ? JSON.parse(stored) : [];
    bookings.push(booking);
    localStorage.setItem('bookedTickets', JSON.stringify(bookings));

    alert(`Thank you! ${this.tickets} ticket(s) booked successfully for ${this.event.title}!`);
    this.router.navigate(['/tickets']);
  }
}
