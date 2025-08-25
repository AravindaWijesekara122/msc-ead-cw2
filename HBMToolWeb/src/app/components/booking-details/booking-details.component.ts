import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BookingService } from 'src/app/services/booking.service';
import { SpecialRequestService } from 'src/app/services/special-request.service';
import { Booking } from 'src/app/Models/booking.model';

@Component({
  selector: 'app-booking-details',
  templateUrl: './booking-details.component.html',
})
export class BookingDetailsComponent implements OnInit {
  booking: Booking | any;
  editableBooking: any = {};
  isEditMode: boolean = false;

  constructor(
    private route: ActivatedRoute,
    private bookingService: BookingService,
    private specialRequestService: SpecialRequestService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const id = params.get('id');
      if (id) {
        this.loadBookingDetails(+id);

        this.route.queryParams.subscribe((queryParams) => {
          if (queryParams['refresh'] === 'true') {
            this.loadBookingDetails(+id);
            setTimeout(() => {
              this.router.navigate([], {
                relativeTo: this.route,
                queryParams: {},
                replaceUrl: true,
              });
            }, 100);
          }
        });
      }
    });
  }

  private loadBookingDetails(bookingId: number): void {
    this.bookingService.getBookingById(bookingId).subscribe({
      next: (data) => {
        this.booking = data;
        this.loadSpecialRequests(bookingId);
      },
      error: (error) => {
        console.error('Error loading booking details:', error);
      }
    });
  }

  private loadSpecialRequests(bookingId: number): void {
    this.specialRequestService
      .getSpecialRequestsByBookingId(bookingId)
      .subscribe({
        next: (requests) => {
          if (this.booking) {
            this.booking.specialRequests = requests;
          }
        },
        error: (error) => {
          console.error('Error loading special requests:', error);
          if (this.booking && !this.booking.specialRequests) {
            this.booking.specialRequests = [];
          }
        },
      });
  }

  goToRoomsPage(): void {
    this.router.navigate(['/rooms']);
  }

  viewRoomsForBooking(bookingId: number): void {
    this.router.navigate(['rooms/booking', bookingId]);
  }

  editBookingRoom(bookingId: number): void {
    this.router.navigate(['/bookings', bookingId, 'rooms', 'edit']);
  }

  editBookingSpecialRequest(bookingId: number): void {
    this.router.navigate(['/bookings', bookingId, 'special-request', 'edit']);
  }

  addSpecialRequest(): void {
    this.router.navigate(['/bookings', this.booking.id, 'special-request', 'edit'], {
      queryParams: { bookingId: this.booking.id }
    });
  }

  hasSpecialRequest(): boolean {
    return !!(this.booking && 
           this.booking.specialRequest && 
           this.booking.specialRequest.id && 
           this.booking.specialRequest.id > 0 &&
           this.booking.specialRequest.description && 
           this.booking.specialRequest.description.trim() !== '' &&
           this.booking.specialRequest.description !== 'No special requests');
  }

  deleteSpecialRequest(): void {
    if (confirm('Are you sure you want to delete this special request?')) {
      this.bookingService.deleteBookingSpecialRequest(this.booking.id).subscribe({
        next: (updatedBooking: Booking) => {
          this.booking = updatedBooking;
          
          // Force refresh to ensure proper state update
          setTimeout(() => {
            this.loadBookingDetails(this.booking.id);
          }, 500);
          
          alert('Special request deleted successfully!');
        },
        error: (error: any) => {
          console.error('Error deleting special request:', error);
          alert('Failed to delete special request. Please try again.');
        }
      });
    }
  }

  editSpecialRequest(request: any): void {
    this.router.navigate(['/special-requests/update', request.id], {
      queryParams: { bookingId: this.booking.bookingId },
    });
  }

  navigateToBookings(): void {
    this.router.navigate(['/bookings']);
  }

  // Edit Mode Methods
  toggleEditMode(): void {
    this.isEditMode = true;
    this.initializeEditableBooking();
  }

  cancelEdit(): void {
    this.isEditMode = false;
    this.editableBooking = {};
  }

  saveBookingDetails(): void {
    if (this.validateBookingDetails()) {
      this.updateBooking();
    }
  }

  private initializeEditableBooking(): void {
    // Convert dates to proper format for date inputs
    const formatDateForInput = (dateString: string): string => {
      if (!dateString) return '';
      const date = new Date(dateString);
      return date.toISOString().split('T')[0];
    };

    this.editableBooking = {
      userName: this.booking.userName || '',
      checkInDate: formatDateForInput(this.booking.checkInDate),
      checkOutDate: formatDateForInput(this.booking.checkOutDate),
      isRecurring: Boolean(this.booking.isRecurring) // Ensure it's a proper boolean
    };
    
  }

  private validateBookingDetails(): boolean {
    // Validate customer name
    if (!this.editableBooking.userName || this.editableBooking.userName.trim().length === 0) {
      alert('Customer name is required.');
      return false;
    }

    // Validate dates
    if (!this.editableBooking.checkInDate || !this.editableBooking.checkOutDate) {
      alert('Both check-in and check-out dates are required.');
      return false;
    }

    const checkInDate = new Date(this.editableBooking.checkInDate);
    const checkOutDate = new Date(this.editableBooking.checkOutDate);

    if (checkInDate >= checkOutDate) {
      alert('Check-in date must be before check-out date.');
      return false;
    }

    if (checkInDate < new Date()) {
      alert('Check-in date cannot be in the past.');
      return false;
    }

    return true;
  }

  private updateBooking(): void {
    const bookingDetails = {
      userName: this.editableBooking.userName.trim(),
      checkInDate: this.editableBooking.checkInDate,
      checkOutDate: this.editableBooking.checkOutDate,
      isRecurring: Boolean(this.editableBooking.isRecurring) // Ensure boolean conversion
    };

    this.bookingService.updateBookingDetails(this.booking.id, bookingDetails).subscribe({
      next: (response: any) => {
        this.isEditMode = false;
        this.editableBooking = {};
        
        // Force refresh the booking data from the server after a short delay
        setTimeout(() => {
          this.loadBookingDetails(this.booking.id);
          alert('Booking details updated successfully!');
        }, 500);
      },
      error: (error: any) => {
        let errorMessage = 'Unknown error';
        if (error.error && typeof error.error === 'string') {
          errorMessage = error.error;
        } else if (error.error && error.error.message) {
          errorMessage = error.error.message;
        } else if (error.error && error.error.errors) {
          errorMessage = Object.keys(error.error.errors).map(key => `${key}: ${error.error.errors[key].join(', ')}`).join('; ');
        } else if (error.message) {
          errorMessage = error.message;
        }
        
        alert(`Failed to update booking details. Error: ${errorMessage}. Please check the console for more details.`);
      }
    });
  }
}
