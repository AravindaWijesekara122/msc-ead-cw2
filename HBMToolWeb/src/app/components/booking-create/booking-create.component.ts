import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BookingService } from 'src/app/services/booking.service';
import { Router } from '@angular/router';
import { BookingCreateRequest } from 'src/app/Models/booking.model';

@Component({
  selector: 'app-booking-create',
  templateUrl: './booking-create.component.html'
})
export class BookingCreateComponent {
  bookingForm: FormGroup;
  isSubmitting = false;

  roomTypes = [
    { type: 'Single', capacity: 1, price: 100 },
    { type: 'Double', capacity: 2, price: 150 },
    { type: 'Triple', capacity: 3, price: 200 }
  ];

  constructor(
    private fb: FormBuilder,
    private bookingService: BookingService,
    private router: Router
  ) {
    this.bookingForm = this.fb.group({
      userName: ['', Validators.required],
      checkInDate: ['', Validators.required],
      checkOutDate: ['', Validators.required],
      roomType: ['', Validators.required],
      isRecurring: [false],
      specialRequestDescription: ['']
    });
  }

  submitBooking() {
    if (this.bookingForm.valid) {
      this.isSubmitting = true;
      
      const formValue = this.bookingForm.value;
      const selectedRoom = this.roomTypes.find(room => room.type === formValue.roomType);
      
      if (!selectedRoom) {
        alert('Please select a valid room type');
        this.isSubmitting = false;
        return;
      }

      const bookingData: BookingCreateRequest = {
        userName: formValue.userName,
        checkInDate: formValue.checkInDate,
        checkOutDate: formValue.checkOutDate,
        isRecurring: formValue.isRecurring || false,
        room: {
          roomType: selectedRoom.type,
          capacity: selectedRoom.capacity,
          pricePerNight: selectedRoom.price
        },
        specialRequest: {
          requestDate: formValue.checkInDate, // Set request date to check-in date
          description: formValue.specialRequestDescription || 'No special requests'
        }
      };

      this.bookingService.createBooking(bookingData).subscribe({
        next: (response) => {
          alert('Booking created successfully!');
          this.router.navigate(['/bookings']);
        },
        error: (error) => {
          console.error('Error creating booking:', error);
          alert('Failed to create booking. Please try again.');
          this.isSubmitting = false;
        }
      });
    } else {
      this.markFormGroupTouched();
    }
  }

  private markFormGroupTouched() {
    Object.keys(this.bookingForm.controls).forEach(key => {
      const control = this.bookingForm.get(key);
      control?.markAsTouched();
    });
  }

  navigateToBookings(): void {
    this.router.navigate(['/bookings']);
  }
}
