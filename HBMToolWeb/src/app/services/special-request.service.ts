import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class SpecialRequestService {
  private apiUrl = `${environment.apiUrl}/specialrequest/specialrequests`;

  constructor(private http: HttpClient) {}

  getAllSpecialRequests(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }

  getSpecialRequestById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/${id}`);
  }

  createSpecialRequest(request: any): Observable<any> {
    return this.http.post(this.apiUrl, request);
  }

  updateSpecialRequest(id: number, request: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/${id}`, request);
  }

  deleteSpecialRequest(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

  getSpecialRequestsByBookingId(bookingId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/booking/${bookingId}`);
  }
}
