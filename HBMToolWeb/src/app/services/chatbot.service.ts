import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ChatbotService {
  private apiUrl = `${environment.apiUrl}/chatbot/ask`;

  constructor(private http: HttpClient) {}

  sendMessage(message: string): Observable<{ response: string }> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    const payload = { message: message };
    
    return this.http.post<{ response: string }>(this.apiUrl, payload, { headers })
      .pipe(
        catchError(error => {
          console.error('Chatbot service error:', error);
          
          return throwError(() => error);
        })
      );
  }


}
