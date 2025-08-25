import { Component, OnInit } from '@angular/core';
import { BookingService } from '../../services/booking.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-bookings',
  templateUrl: './booking.component.html',
})
export class BookingsComponent implements OnInit {
  bookings: any[] = [];
  showChat = false;

  constructor(private bookingService: BookingService, private router: Router) {}

  ngOnInit(): void {
    this.loadBookings();
    this.bookings = [
      {
        bookingId: 1,
        checkInDate: new Date('2025-07-15'),
        checkOutDate: new Date('2025-07-18'),
        rooms: [{ type: 'Standard' }],
        specialRequests: ['Late checkout'],
        isRecurring: false,
      },
    ];
  }

  loadBookings(): void {
    this.bookingService.getBookings().subscribe((data) => {
      // Sort bookings by booking ID in descending order (most recently added first)
      // Higher booking ID typically means more recently created booking
      this.bookings = data.sort((a: any, b: any) => {
        const idA = a.id || a.bookingId || 0;
        const idB = b.id || b.bookingId || 0;
        
        // Primary sort: by booking ID (descending - most recent first)
        return idB - idA;
      });
    });
  }

  navigateToCreate(): void {
    this.router.navigate(['booking-create/']);
  }

  navigateToDetails(id: number): void {
    this.router.navigate(['/bookings/', id]);
  }

  deleteBooking(id: number): void {
    if (confirm('Are you sure you want to delete this booking?')) {
      this.bookingService.deleteBooking(id).subscribe(() => {
        this.loadBookings();
      });
    }
  }
}
