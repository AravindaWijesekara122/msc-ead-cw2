
import { ActivatedRoute, Router } from '@angular/router';
import { RoomService } from '../../services/room.service';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-rooms',
  templateUrl: './rooms.component.html',
  styleUrls: ['./rooms.component.css']
})
export class RoomsComponent implements OnInit {
  rooms: any[] = [];
  bookingId: number | null = null;
  isBookingSpecific: boolean = false;
  hasRoom: boolean = false; // Track if booking has a room

  constructor(
    private roomService: RoomService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.bookingId = params['bookingId'] ? +params['bookingId'] : null;
      this.isBookingSpecific = this.bookingId !== null;
      this.loadRooms();
    });
  }

  loadRooms(): void {
    if (this.isBookingSpecific && this.bookingId) {
      this.roomService.getRoomsByBookingId(this.bookingId).subscribe({
        next: (data) => {
          this.rooms = data;
          this.hasRoom = this.rooms.length > 0; // Update hasRoom based on rooms count
        },
        error: (error) => {
          console.error('Error loading rooms for booking:', error);
          this.hasRoom = false; // Set to false on error
        }
      });
    } else {
      this.roomService.getRooms().subscribe({
        next: (data) => {
          this.rooms = data;
          this.hasRoom = false; // Not applicable for general room management
        },
        error: (error) => {
          console.error('Error loading all rooms:', error);
        }
      });
    }
  }

  addRoom(): void {
    if (this.isBookingSpecific) {
      this.router.navigate(['/bookings', this.bookingId, 'rooms', 'add']);
    } else {
      this.router.navigate(['/rooms/add']);
    }
  }

  editRoom(room: any): void {
    if (this.isBookingSpecific) {
      this.router.navigate(['/bookings', this.bookingId, 'rooms', room.id, 'edit']);
    } else {
      this.router.navigate(['/rooms', room.id, 'edit']);
    }
  }

  deleteRoom(roomId: number): void {
    const confirmMessage = `Are you sure you want to delete room #${roomId}? This action cannot be undone.`;
    
    if (confirm(confirmMessage)) {
      this.roomService.deleteRoom(roomId).subscribe({
        next: (response) => {
          alert('Room deleted successfully!');
          this.loadRooms(); // Reload the rooms list - this will update hasRoom
        },
        error: (error) => {
          console.error('Error deleting room:', error);
          let errorMessage = 'Failed to delete room. ';
          
          if (error.status === 404) {
            errorMessage += 'Room not found.';
          } else if (error.status === 400) {
            errorMessage += 'Cannot delete room - it may be associated with active bookings.';
          } else if (error.status === 0) {
            errorMessage += 'Server is not reachable.';
          } else {
            errorMessage += `Server error: ${error.status}`;
          }
          
          alert(errorMessage);
        }
      });
    }
  }

  // Check if Add Room button should be disabled
  isAddRoomDisabled(): boolean {
    return this.isBookingSpecific && this.hasRoom;
  }

  navigateToBookings(): void {
    this.router.navigate(['/bookings']);
  }

  navigateToBookingDetails(): void {
    if (this.bookingId) {
      this.router.navigate(['/bookings', this.bookingId]);
    }
  }
}