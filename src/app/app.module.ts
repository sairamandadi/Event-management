import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';  // Import FormsModule for ngModel binding
import { HttpClientModule } from '@angular/common/http'; // For HTTP requests
import { AppRoutingModule } from './app-routing.module';
import { FooterComponent } from './footer/footer.component';
import { AppComponent } from './app.component';
import { EventListComponent } from './event-list/event-list.component';
import { CreateEventComponent } from './create-event/create-event.component';
import { TicketManagementComponent } from './ticket-management/ticket-management.component';
import { UserRegistrationComponent } from './user-registration/user-registration.component';
import { NavbarComponent } from './navbar/navbar.component';
import { HeaderComponent } from './header/header.component';
import { BookingComponent } from './booking/booking.component';
@NgModule({
  declarations: [
    AppComponent,
    EventListComponent,
    CreateEventComponent,
    TicketManagementComponent,
    UserRegistrationComponent,
    FooterComponent,
    NavbarComponent,
    HeaderComponent,
    BookingComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,          
    HttpClientModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
