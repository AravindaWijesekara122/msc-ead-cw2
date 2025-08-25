import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class RoomService {
  private apiUrl = `${environment.apiUrl}/room/rooms`;

  constructor(private http: HttpClient) {}

  getRooms(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  getRoomsByBookingId(bookingId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/booking/${bookingId}`);
  }

  getRoomById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  addRoom(room: any): Observable<any> {
    return this.http.post(this.apiUrl, room);
  }

  updateRoom(room: any): Observable<any> {
    return this.http.put(this.apiUrl, room);
  }

  deleteRoom(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
