import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { SpecialRequestService } from 'src/app/services/special-request.service';
import { BookingService } from 'src/app/services/booking.service';

@Component({
  selector: 'app-special-request-create',
  templateUrl: './special-request-create.component.html'
})
export class SpecialRequestCreateComponent implements OnInit {
  requestForm: FormGroup;
  bookingId: string | null = null;
  requestId: string | null = null;
  isEditMode: boolean = false;
  loading: boolean = false;

  constructor(
    private fb: FormBuilder,
    private specialRequestService: SpecialRequestService,
    private bookingService: BookingService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.requestForm = this.fb.group({
      bookingId: ['', Validators.required],
      requestDate: ['', Validators.required],
      description: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.requestId = params['requestId'] || params['id'];
      this.isEditMode = !!this.requestId;
      
      if (this.isEditMode) {
        this.loadSpecialRequestForEdit();
      }
    });

    this.route.queryParams.subscribe(params => {
      if (params['bookingId']) {
        this.bookingId = params['bookingId'];
        if (!this.isEditMode) {
          this.requestForm.patchValue({
            bookingId: this.bookingId
          });
          // Load booking to get check-in date
          this.loadBookingForCheckInDate();
        }
      }
    });
  }

  private loadBookingForCheckInDate(): void {
    if (this.bookingId) {
      this.bookingService.getBookingById(+this.bookingId).subscribe({
        next: (booking) => {
          // Set the request date to the booking's check-in date
          const checkInDate = new Date(booking.checkInDate);
          const formattedDate = checkInDate.toISOString().split('T')[0]; // Format as YYYY-MM-DD
          this.requestForm.patchValue({
            requestDate: formattedDate
          });
        },
        error: (error) => {
          console.error('Error loading booking:', error);
          // Fallback to current date if booking load fails
          const today = new Date().toISOString().split('T')[0];
          this.requestForm.patchValue({
            requestDate: today
          });
        }
      });
    }
  }

  private loadSpecialRequestForEdit(): void {
    if (this.requestId) {
      this.loading = true;
      this.specialRequestService.getSpecialRequestById(+this.requestId).subscribe({
        next: (request) => {
          this.bookingId = request.bookingId.toString();
          const requestDate = request.requestDate ? new Date(request.requestDate).toISOString().split('T')[0] : '';
          this.requestForm.patchValue({
            bookingId: request.bookingId,
            requestDate: requestDate,
            description: request.description
          });
          this.loading = false;
        },
        error: (error) => {
          console.error('Error loading special request:', error);
          this.loading = false;
        }
      });
    }
  }

  onSubmit(): void {
    if (this.requestForm.valid) {
      const formData = this.requestForm.value;
      this.loading = true;

      if (this.isEditMode) {
        this.specialRequestService.updateSpecialRequest(+this.requestId!, formData).subscribe({
          next: (response) => {
            this.loading = false;
            this.navigateBack(response);
          },
          error: (error) => {
            console.error('Error updating special request:', error);
            this.loading = false;
          }
        });
      } else {
        this.specialRequestService.createSpecialRequest(formData).subscribe({
          next: (response) => {
            this.loading = false;
            this.navigateBack(response);
          },
          error: (error) => {
            console.error('Error creating special request:', error);
            this.loading = false;
          }
        });
      }
    }
  }

  private navigateBack(response?: any): void {
    const queryParams: any = { refresh: 'true' };
    
    if (response?.id || response?.requestId) {
      queryParams[this.isEditMode ? 'updatedRequestId' : 'newRequestId'] = response.id || response.requestId;
    }

    this.router.navigate(['/bookings', this.bookingId || this.requestForm.value.bookingId], {
      queryParams
    });
  }

  cancel(): void {
    if (this.bookingId) {
      this.router.navigate(['/bookings', this.bookingId]);
    } else {
      this.router.navigate(['/bookings']);
    }
  }

  get pageTitle(): string {
    return this.isEditMode ? 'Edit Special Request' : 'Create Special Request';
  }

  get submitButtonText(): string {
    return this.isEditMode ? 'Update Special Request' : 'Create Special Request';
  }
}