import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { switchMap } from 'rxjs/operators';
import { Booking, BookingCreateRequest } from '../Models/booking.model';
import { SpecialRequestService } from './special-request.service';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class BookingService {
  private apiUrl = `${environment.apiUrl}/booking/bookings`;

  constructor(private http: HttpClient, private specialRequestService: SpecialRequestService) {}

  getBookings(): Observable<Booking[]> {
    return this.http.get<Booking[]>(this.apiUrl);
  }

  getBookingById(id: number): Observable<Booking> {
    return this.http.get<Booking>(`${this.apiUrl}/${id}`);
  }

  createBooking(booking: BookingCreateRequest): Observable<Booking> {
    return this.http.post<Booking>(`${this.apiUrl}`, booking);
  }

  deleteBooking(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  updateBooking(bookingId: number, booking: any): Observable<Booking> {
    return this.http.put<Booking>(`${this.apiUrl}/${bookingId}`, booking);
  }

  updateBookingRoom(bookingId: number, roomData: any): Observable<Booking> {
    // Get the current booking, update the room details, and send the full booking back
    return this.getBookingById(bookingId).pipe(
      switchMap((currentBooking: any) => {
        // Ensure we maintain the complete booking structure as required by the API
        const updatedBooking = {
          id: currentBooking.id,
          userName: currentBooking.userName,
          checkInDate: currentBooking.checkInDate,
          checkOutDate: currentBooking.checkOutDate,
          isRecurring: currentBooking.isRecurring || false,
          room: {
            id: currentBooking.room?.id || 0,
            roomType: roomData.roomType,
            capacity: roomData.capacity,
            pricePerNight: roomData.pricePerNight
          },
          specialRequest: currentBooking.specialRequest || {
            id: 0,
            requestDate: new Date().toISOString(),
            description: ""
          }
        };
        
        return this.updateBooking(bookingId, updatedBooking);
      })
    );
  }

  updateBookingSpecialRequest(bookingId: number, specialRequestData: any): Observable<Booking> {
    // Get the current booking, update the special request details, and send the full booking back
    return this.getBookingById(bookingId).pipe(
      switchMap((currentBooking: any) => {
        // Ensure we maintain the complete booking structure
        const updatedBooking = {
          id: currentBooking.id,
          userName: currentBooking.userName,
          checkInDate: currentBooking.checkInDate,
          checkOutDate: currentBooking.checkOutDate,
          isRecurring: currentBooking.isRecurring || false,
          room: currentBooking.room || {
            id: 0,
            roomType: "",
            capacity: 0,
            pricePerNight: 0
          },
          specialRequest: {
            id: currentBooking.specialRequest?.id || 0,
            requestDate: specialRequestData.requestDate || new Date().toISOString(),
            description: specialRequestData.description
          }
        };
        
        return this.updateBooking(bookingId, updatedBooking);
      })
    );
  }

  updateBookingDetails(bookingId: number, bookingDetails: { userName: string, checkInDate: string, checkOutDate: string, isRecurring: boolean }): Observable<Booking> {
    // Get the current booking, update the basic details, and send the full booking back
    return this.getBookingById(bookingId).pipe(
      switchMap((currentBooking: any) => {
        // Ensure we maintain the complete booking structure as required by the API
        const updatedBooking = {
          id: currentBooking.id,
          userName: bookingDetails.userName,
          checkInDate: bookingDetails.checkInDate,
          checkOutDate: bookingDetails.checkOutDate,
          isRecurring: Boolean(bookingDetails.isRecurring), // Ensure it's a proper boolean
          room: currentBooking.room || {
            id: 0,
            roomType: "",
            capacity: 0,
            pricePerNight: 0
          },
          specialRequest: currentBooking.specialRequest || {
            id: 0,
            requestDate: new Date().toISOString(),
            description: ""
          }
        };
        
        return this.updateBooking(bookingId, updatedBooking);
      })
    );
  }

  deleteBookingSpecialRequest(bookingId: number): Observable<Booking> {
    // Get the current booking, delete the special request using special request service, then return updated booking
    return this.getBookingById(bookingId).pipe(
      switchMap((currentBooking: any) => {
        if (currentBooking.specialRequest && currentBooking.specialRequest.id && currentBooking.specialRequest.id > 0) {
          // Delete the special request using the special request service
          return this.specialRequestService.deleteSpecialRequest(currentBooking.specialRequest.id).pipe(
            switchMap(() => {
              // After deletion, fetch the updated booking
              return this.getBookingById(bookingId);
            })
          );
        } else {
          // No special request to delete, return current booking
          return of(currentBooking);
        }
      })
    );
  }
}
