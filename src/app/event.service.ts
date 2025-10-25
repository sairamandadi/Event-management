import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class EventService {
  private storageKey = 'tillyEvents';
  private events: any[] = [];

  private defaultEvents = [
    {
      id: '1',
      title: 'Arjit Singh Concert',
      date: '2025-11-08',
      location: 'Music Arena',
      img: 'assets/arjit1.jpg',
      amount: 'Rs 799'
    },
    {
      id: '2',
      title: 'Ladies Night',
      date: '2026-08-20',
      location: 'LB Stadium',
      img: 'assets/nightlife.jpg',
      amount: 'Free'
    },
    {
      id: '3',
      title: 'Halloween Bash',
      date: '2025-10-31',
      location: 'Dark Rock Club',
      img: 'assets/halloween.jpg',
      amount: 'Rs 499'
    }
  ];

  constructor() {
    this.loadEventsFromLocalStorage();
  }

  private loadEventsFromLocalStorage() {
    const stored = localStorage.getItem(this.storageKey);
    if (stored) {
      this.events = JSON.parse(stored);
    } else {
      this.events = [...this.defaultEvents];
      this.saveToLocalStorage();
    }
  }

  private saveToLocalStorage() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.events));
  }

  getEvents() {
    return this.events;
  }

  getEventById(id: string | null) {
    return this.events.find(e => e.id === id);
  }

  createEvent(event: any) {
    event.id = (Math.max(...this.events.map(e => +e.id), 0) + 1).toString();
    this.events.push(event);
    this.saveToLocalStorage();
  }
}
