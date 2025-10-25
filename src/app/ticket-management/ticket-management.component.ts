import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-ticket-management',
  templateUrl: './ticket-management.component.html',
  styleUrls: ['./ticket-management.component.css']
})
export class TicketManagementComponent implements OnInit {
  tickets: any[] = [];

  ngOnInit() {
    this.loadBookedTickets();
  }

  loadBookedTickets() {
    const stored = localStorage.getItem('bookedTickets');
    if (stored) {
      this.tickets = JSON.parse(stored);
    } else {
      // Sample data for demonstration
      this.tickets = [
        {
          id: '1',
          eventTitle: 'Arjit Singh Concert',
          date: '2025-11-08',
          location: 'Music Arena',
          img: 'assets/arijit.jpg',
          amount: 'Rs 799',
          quantity: 2,
          status: 'Confirmed'
        },
        {
          id: '2',
          eventTitle: 'Halloween Bash',
          date: '2025-10-31',
          location: 'Dark Rock Club',
          img: 'assets/halloween.jpg',
          amount: 'Rs 499',
          quantity: 1,
          status: 'Pending'
        }
      ];
    }
  }
}
