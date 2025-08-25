import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BookingsComponent } from './components/booking/booking.component';
import { BookingDetailsComponent } from './components/booking-details/booking-details.component';
import { SpecialRequestCreateComponent } from './components/special-request-create/special-request-create.component';
import { SpecialRequestUpdateComponent } from './components/special-request-update/special-request-update.component';
import { RoomsComponent } from './components/rooms/rooms.component';
import { BookingCreateComponent } from './components/booking-create/booking-create.component';
import { WeeklyReportComponent } from './components/weekly-report/weekly-report.component';
import { RoomEditComponent } from './components/room-edit/room-edit.component';

const routes: Routes = [
  { path: 'bookings', component: BookingsComponent },
  { path: 'bookings/:id', component: BookingDetailsComponent },
  { path: 'bookings/:bookingId/rooms/edit', component: RoomEditComponent },
  { path: 'bookings/:bookingId/special-request/edit', component: SpecialRequestUpdateComponent },
  { path: 'rooms', component: RoomsComponent },
  { path: 'rooms/add', component: RoomEditComponent },
  { path: 'rooms/:roomId/edit', component: RoomEditComponent },
  { path: 'rooms/booking/:bookingId', component: RoomsComponent },
  { path: 'bookings/:bookingId/rooms/add', component: RoomEditComponent },
  { path: 'bookings/:bookingId/rooms/:roomId/edit', component: RoomEditComponent },
  { path: 'special-requests/create', component: SpecialRequestCreateComponent },
  { path: 'special-requests/update/:requestId', component: SpecialRequestCreateComponent },
  { path: 'special-requests/update/:id', component: SpecialRequestUpdateComponent },
  { path: 'booking-create', component: BookingCreateComponent },
  { path: 'report', component: WeeklyReportComponent },
  { path: '', redirectTo: '/bookings', pathMatch: 'full' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}

