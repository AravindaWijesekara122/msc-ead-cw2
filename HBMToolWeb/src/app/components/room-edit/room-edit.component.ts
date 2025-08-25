import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RoomService } from '../../services/room.service';
import { BookingService } from '../../services/booking.service';

@Component({
  selector: 'app-room-edit',
  templateUrl: './room-edit.component.html',
  styleUrls: ['./room-edit.component.css']
})
export class RoomEditComponent implements OnInit {
  roomForm: FormGroup;
  roomId: number | null = null;
  bookingId: number | null = null;
  isEditMode: boolean = false;
  isBookingSpecific: boolean = false;
  isLoading: boolean = false;

  roomTypes = [
    { type: 'Single', capacity: 1, pricePerNight: 100 },
    { type: 'Double', capacity: 2, pricePerNight: 150 },
    { type: 'Triple', capacity: 3, pricePerNight: 200 }
  ];

  constructor(
    private fb: FormBuilder,
    private roomService: RoomService,
    private bookingService: BookingService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.roomForm = this.fb.group({
      roomType: ['', [Validators.required]],
      capacity: [{ value: 1, disabled: true }, [Validators.required, Validators.min(1), Validators.max(10)]],
      pricePerNight: [{ value: 0, disabled: true }, [Validators.required, Validators.min(0)]]
    });

    // Listen for room type changes to automatically update capacity and price
    this.roomForm.get('roomType')?.valueChanges.subscribe(roomType => {
      this.onRoomTypeChange(roomType);
    });
  }

  onRoomTypeChange(roomType: string): void {
    const selectedRoom = this.roomTypes.find(room => room.type === roomType);
    if (selectedRoom) {
      // Update capacity and price based on selected room type
      this.roomForm.patchValue({
        capacity: selectedRoom.capacity,
        pricePerNight: selectedRoom.pricePerNight
      });
    }
  }

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.roomId = params['roomId'] ? +params['roomId'] : null;
      this.bookingId = params['bookingId'] ? +params['bookingId'] : null;
      this.isEditMode = this.roomId !== null;
      this.isBookingSpecific = this.bookingId !== null;

      if (this.isBookingSpecific && this.bookingId) {
        // Always load booking details when in booking context
        this.loadBookingRoomDetails(this.bookingId);
      } else if (this.isEditMode && this.roomId) {
        // Load individual room details for general room editing
        this.loadRoom(this.roomId);
      }
    });
  }

  loadBookingRoomDetails(bookingId: number): void {
    this.isLoading = true;
    this.bookingService.getBookingById(bookingId).subscribe({
      next: (booking: any) => {
        if (booking.room && this.isEditMode) {
          // Only populate form if we're in edit mode and room exists
          this.roomForm.patchValue({
            roomType: booking.room.roomType,
            capacity: booking.room.capacity,
            pricePerNight: booking.room.pricePerNight
          });
        }
        // If we're in add mode (!this.isEditMode), leave form empty for new room selection
        this.isLoading = false;
      },
      error: (error: any) => {
        console.error('Error loading booking details:', error);
        alert('Error loading booking details. Please try again.');
        this.goBack();
        this.isLoading = false;
      }
    });
  }

  loadRoom(roomId: number): void {
    this.isLoading = true;
    this.roomService.getRoomById(roomId).subscribe({
      next: (room: any) => {
        // Set the form values based on the loaded room
        this.roomForm.patchValue({
          roomType: room.roomType,
          capacity: room.capacity,
          pricePerNight: room.pricePerNight
        });
        this.isLoading = false;
      },
      error: (error: any) => {
        console.error('Error loading room:', error);
        alert('Error loading room details. Please try again.');
        this.goBack();
        this.isLoading = false;
      }
    });
  }

  onSubmit(): void {
    const roomTypeValue = this.roomForm.get('roomType')?.value;
    
    if (roomTypeValue) {
      this.isLoading = true;
      
      // Get all form values, including disabled ones
      const formValues = this.roomForm.getRawValue();
      const roomData = {
        roomType: formValues.roomType,
        capacity: formValues.capacity,
        pricePerNight: formValues.pricePerNight,
        ...(this.isEditMode && { id: this.roomId })
      };

      let operation: any;

      if (this.isBookingSpecific && this.bookingId) {
        // Update room details in a specific booking (both add and edit use the same method)
        operation = this.bookingService.updateBookingRoom(this.bookingId, roomData);
      } else {
        // Regular room create/update
        operation = this.isEditMode 
          ? this.roomService.updateRoom(roomData)
          : this.roomService.addRoom(roomData);
      }

      operation.subscribe({
        next: (response: any) => {
          let message = '';
          
          if (this.isBookingSpecific) {
            message = this.isEditMode 
              ? 'Booking room details updated successfully! The booking now shows the updated room information.'
              : 'Room added to booking successfully! The booking now has a room assigned.';
          } else {
            message = this.isEditMode ? 'Room updated successfully!' : 'Room created successfully!';
          }
          
          alert(message);
          this.goBack();
        },
        error: (error: any) => {
          let errorMessage = '';
          
          if (this.isBookingSpecific) {
            errorMessage = this.isEditMode 
              ? 'Failed to update booking room details. '
              : 'Failed to add room to booking. ';
          } else {
            errorMessage = 'Failed to save room. ';
          }
          
          if (error.status === 400) {
            errorMessage += 'Please check your input data.';
            if (error.error && error.error.message) {
              errorMessage += ` Details: ${error.error.message}`;
            }
          } else if (error.status === 404) {
            errorMessage += this.isBookingSpecific ? 'Booking not found.' : 'Room not found.';
          } else if (error.status === 0) {
            errorMessage += 'Server is not reachable.';
          } else {
            errorMessage += `Server error: ${error.status}`;
            if (error.error && error.error.message) {
              errorMessage += ` - ${error.error.message}`;
            }
          }
          
          alert(errorMessage);
          this.isLoading = false;
        }
      });
    } else {
      alert('Please select a room type.');
      this.markFormGroupTouched();
    }
  }

  markFormGroupTouched(): void {
    Object.keys(this.roomForm.controls).forEach(key => {
      this.roomForm.get(key)?.markAsTouched();
    });
  }

  goBack(): void {
    if (this.isBookingSpecific) {
      // Navigate back to the booking-specific rooms page to see the updated room list
      this.router.navigate(['/rooms/booking', this.bookingId]);
    } else {
      this.router.navigate(['/rooms']);
    }
  }

  isFieldInvalid(fieldName: string): boolean {
    const field = this.roomForm.get(fieldName);
    return !!(field && field.invalid && (field.dirty || field.touched));
  }

  getFieldError(fieldName: string): string {
    const field = this.roomForm.get(fieldName);
    if (field?.errors) {
      if (field.errors['required']) return `${fieldName} is required`;
      if (field.errors['min']) return `${fieldName} must be at least ${field.errors['min'].min}`;
      if (field.errors['max']) return `${fieldName} must be at most ${field.errors['max'].max}`;
    }
    return '';
  }

  // Debug method to test the booking update structure
  testBookingUpdate(): void {
    if (this.isBookingSpecific && this.bookingId) {
      this.bookingService.getBookingById(this.bookingId).subscribe({
        next: (booking: any) => {
          // Test update with sample room data
          const testRoomData = {
            roomType: 'Single',
            capacity: 1,
            pricePerNight: 100
          };
          
          // Test the actual update call
          if (this.bookingId) {
            this.bookingService.updateBookingRoom(this.bookingId, testRoomData).subscribe({
              next: (result: any) => {
                alert('Debug test successful! Check console for details.');
              },
              error: (error: any) => {
                alert('Debug test failed! Check console for error details.');
              }
            });
          }
        },
        error: (error: any) => {
          alert('Failed to get booking for debug test.');
        }
      });
    } else {
      alert('Debug is only available when editing booking rooms.');
    }
  }

  navigateToBookings(): void {
    this.router.navigate(['/bookings']);
  }
}
