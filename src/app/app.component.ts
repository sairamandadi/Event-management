import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent {
  // Add an events property initialized as an empty array or with sample data
  events = [
    { title: 'Sample Event 1', date: '2025-11-01' },
    { title: 'Sample Event 2', date: '2025-11-05' }
  ];
}
