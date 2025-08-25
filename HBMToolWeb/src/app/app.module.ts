import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BookingsComponent } from './components/booking/booking.component';
import { BookingDetailsComponent } from './components/booking-details/booking-details.component';
import { SpecialRequestCreateComponent } from './components/special-request-create/special-request-create.component';
import { SpecialRequestUpdateComponent } from './components/special-request-update/special-request-update.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RoomsComponent } from './components/rooms/rooms.component';
import { BookingCreateComponent } from './components/booking-create/booking-create.component';
import { WeeklyReportComponent } from './components/weekly-report/weekly-report.component';
import { ChatbotComponent } from './components/chatbot/chatbot.component';
import { RoomEditComponent } from './components/room-edit/room-edit.component';

@NgModule({
  declarations: [
    AppComponent,
    BookingsComponent,
    BookingDetailsComponent,
    SpecialRequestCreateComponent,
    SpecialRequestUpdateComponent,
    RoomsComponent,
    BookingCreateComponent,
    WeeklyReportComponent,
    ChatbotComponent,
    RoomEditComponent,
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    AppRoutingModule,
    ReactiveFormsModule,
    FormsModule,
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
