import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { SpecialRequestService } from '../../services/special-request.service';
import { BookingService } from '../../services/booking.service';

@Component({
  selector: 'app-special-request-update',
  templateUrl: './special-request-update.component.html',
  styleUrls: ['./special-request-update.component.css']
})
export class SpecialRequestUpdateComponent implements OnInit {
  specialRequestForm: FormGroup;
  requestId: number | null = null;
  bookingId: number | null = null;
  isBookingSpecific: boolean = false;
  isLoading: boolean = false;

  constructor(
    private fb: FormBuilder,
    private specialRequestService: SpecialRequestService,
    private bookingService: BookingService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.specialRequestForm = this.fb.group({
      description: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(500)]],
      requestDate: [new Date().toISOString().substring(0, 10), [Validators.required]]
    });
  }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.requestId = params['id'] ? +params['id'] : null;
      this.bookingId = params['bookingId'] ? +params['bookingId'] : null;
      this.isBookingSpecific = this.bookingId !== null;

      if (this.isBookingSpecific && this.bookingId) {
        this.loadBookingSpecialRequest(this.bookingId);
      } else if (this.requestId) {
        this.loadSpecialRequest(this.requestId);
      }
    });
  }

  loadBookingSpecialRequest(bookingId: number): void {
    this.isLoading = true;
    
    this.bookingService.getBookingById(bookingId).subscribe({
      next: (booking: any) => {
        
        // Always use booking's check-in date as the default for new requests
        // Extract date part without timezone conversion to avoid date shifting
        let checkInDate: string;
        if (booking.checkInDate) {
          // If the date is already in YYYY-MM-DD format, use it directly
          if (typeof booking.checkInDate === 'string' && booking.checkInDate.includes('T')) {
            checkInDate = booking.checkInDate.substring(0, 10);
          } else if (typeof booking.checkInDate === 'string' && booking.checkInDate.match(/^\d{4}-\d{2}-\d{2}$/)) {
            checkInDate = booking.checkInDate;
          } else {
            // Parse date more carefully to avoid timezone issues
            const date = new Date(booking.checkInDate);
            const year = date.getFullYear();
            const month = String(date.getMonth() + 1).padStart(2, '0');
            const day = String(date.getDate()).padStart(2, '0');
            checkInDate = `${year}-${month}-${day}`;
          }
        } else {
          checkInDate = new Date().toISOString().substring(0, 10);
        }
        
        if (booking.specialRequest && booking.specialRequest.description) {
          // Editing existing special request
          let requestDate: string;
          if (booking.specialRequest.requestDate) {
            // Handle existing request date with same timezone-safe approach
            if (typeof booking.specialRequest.requestDate === 'string' && booking.specialRequest.requestDate.includes('T')) {
              requestDate = booking.specialRequest.requestDate.substring(0, 10);
            } else if (typeof booking.specialRequest.requestDate === 'string' && booking.specialRequest.requestDate.match(/^\d{4}-\d{2}-\d{2}$/)) {
              requestDate = booking.specialRequest.requestDate;
            } else {
              const date = new Date(booking.specialRequest.requestDate);
              const year = date.getFullYear();
              const month = String(date.getMonth() + 1).padStart(2, '0');
              const day = String(date.getDate()).padStart(2, '0');
              requestDate = `${year}-${month}-${day}`;
            }
          } else {
            requestDate = checkInDate;
          }
            
          this.specialRequestForm.patchValue({
            description: booking.specialRequest.description,
            requestDate: requestDate
          });
        } else {
          // Creating new special request - use check-in date
          this.specialRequestForm.patchValue({
            description: '',
            requestDate: checkInDate
          });
        }
        this.isLoading = false;
      },
      error: (error: any) => {
        console.error('Error loading booking special request:', error);
        alert('Error loading booking special request details. Please try again.');
        this.goBack();
        this.isLoading = false;
      }
    });
  }

  loadSpecialRequest(requestId: number): void {
    this.isLoading = true;
    
    this.specialRequestService.getSpecialRequestById(requestId).subscribe({
      next: (request: any) => {
        let requestDate: string;
        if (request.requestDate) {
          // Handle request date with timezone-safe approach
          if (typeof request.requestDate === 'string' && request.requestDate.includes('T')) {
            requestDate = request.requestDate.substring(0, 10);
          } else if (typeof request.requestDate === 'string' && request.requestDate.match(/^\d{4}-\d{2}-\d{2}$/)) {
            requestDate = request.requestDate;
          } else {
            const date = new Date(request.requestDate);
            const year = date.getFullYear();
            const month = String(date.getMonth() + 1).padStart(2, '0');
            const day = String(date.getDate()).padStart(2, '0');
            requestDate = `${year}-${month}-${day}`;
          }
        } else {
          const today = new Date();
          const year = today.getFullYear();
          const month = String(today.getMonth() + 1).padStart(2, '0');
          const day = String(today.getDate()).padStart(2, '0');
          requestDate = `${year}-${month}-${day}`;
        }
          
        this.specialRequestForm.patchValue({
          description: request.description,
          requestDate: requestDate
        });
        this.isLoading = false;
      },
      error: (error: any) => {
        console.error('Error loading special request:', error);
        alert('Error loading special request details. Please try again.');
        this.goBack();
        this.isLoading = false;
      }
    });
  }

  onSubmit(): void {
    if (this.specialRequestForm.valid) {
      this.isLoading = true;
      
      const formValues = this.specialRequestForm.value;
      const specialRequestData = {
        description: formValues.description,
        requestDate: new Date(formValues.requestDate).toISOString()
      };

      let operation: any;

      if (this.isBookingSpecific && this.bookingId) {
        // Update special request in a specific booking
        operation = this.bookingService.updateBookingSpecialRequest(this.bookingId, specialRequestData);
      } else if (this.requestId) {
        // Regular special request update
        operation = this.specialRequestService.updateSpecialRequest(this.requestId, specialRequestData);
      }

      if (operation) {
        operation.subscribe({
          next: (response: any) => {
            const message = this.isBookingSpecific 
              ? 'Booking special request updated successfully!'
              : 'Special request updated successfully!';
            alert(message);
            this.goBack();
          },
          error: (error: any) => {
            let errorMessage = this.isBookingSpecific 
              ? 'Failed to update booking special request. '
              : 'Failed to update special request. ';
            
            if (error.status === 400) {
              errorMessage += 'Please check your input data.';
            } else if (error.status === 404) {
              errorMessage += this.isBookingSpecific ? 'Booking not found.' : 'Special request not found.';
            } else if (error.status === 0) {
              errorMessage += 'Server is not reachable.';
            } else {
              errorMessage += `Server error: ${error.status}`;
            }
            
            alert(errorMessage);
            this.isLoading = false;
          }
        });
      }
    } else {
      alert('Please fill in all required fields correctly.');
      this.markFormGroupTouched();
    }
  }

  markFormGroupTouched(): void {
    Object.keys(this.specialRequestForm.controls).forEach(key => {
      this.specialRequestForm.get(key)?.markAsTouched();
    });
  }

  goBack(): void {
    if (this.isBookingSpecific) {
      this.router.navigate(['/bookings', this.bookingId]);
    } else {
      this.router.navigate(['/bookings']);
    }
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.specialRequestForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  getFieldError(fieldName: string): string {
    const field = this.specialRequestForm.get(fieldName);
    if (field?.errors) {
      if (field.errors['required']) return `${fieldName} is required`;
      if (field.errors['minlength']) return `${fieldName} must be at least ${field.errors['minlength'].requiredLength} characters`;
      if (field.errors['maxlength']) return `${fieldName} must be at most ${field.errors['maxlength'].requiredLength} characters`;
    }
    return '';
  }

  navigateToBookings(): void {
    this.router.navigate(['/bookings']);
  }
}
