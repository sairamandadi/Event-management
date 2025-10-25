import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { EventListComponent } from './event-list/event-list.component';
import { CreateEventComponent } from './create-event/create-event.component';
import { TicketManagementComponent } from './ticket-management/ticket-management.component';
import { UserRegistrationComponent } from './user-registration/user-registration.component';
import { BookingComponent } from './booking/booking.component';

const routes: Routes = [
  { path: 'events', component: EventListComponent },
  { path: 'create', component: CreateEventComponent },
  { path: 'tickets', component: TicketManagementComponent },
  { path: 'register', component: UserRegistrationComponent },
  { path: 'book/:id', component: BookingComponent },
  { path: '', redirectTo: '/events', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
