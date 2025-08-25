import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { WeeklyReport } from '../Models/report-mode';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ReportService {
  private apiUrl = `${environment.apiUrl}/reports`;

  constructor(private http: HttpClient) {}

  getWeeklyReport(weekStart: string): Observable<WeeklyReport> {
    return this.http.get<WeeklyReport>(`${this.apiUrl}/full-weekly-report?startDate=${weekStart}`);
  }
}
