import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { DailySpecialRequest, WeeklyBooking } from 'src/app/Models/report-mode';
import { ReportService } from 'src/app/services/report.service';

@Component({
  selector: 'app-weekly-report',
  templateUrl: './weekly-report.component.html'
})
export class WeeklyReportComponent {
  weekStart: string = '';
  weeklyBookings: WeeklyBooking[] = [];
  dailySpecialRequests: DailySpecialRequest[] = [];

  constructor(
    private reportService: ReportService,
    private router: Router
  ) {}

  get validDailySpecialRequests(): DailySpecialRequest[] {
    // Filter out requests with invalid dates (like "0001-01-01T00:00:00")
    return this.dailySpecialRequests.filter(daily => {
      const date = new Date(daily.requestDate);
      return date.getFullYear() > 1900; // Filter out dates before 1900 (invalid dates)
    });
  }

  formatRequestDate(dateString: string): string {
    const date = new Date(dateString);
    if (date.getFullYear() <= 1900) {
      return 'No specific date';
    }
    return date.toLocaleDateString('en-US', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  }

  loadReport(): void {
    if (this.weekStart) {
      this.reportService.getWeeklyReport(this.weekStart).subscribe({
        next: (data) => {
          this.weeklyBookings = data?.weeklyBookings || [];
          this.dailySpecialRequests = data?.dailySpecialRequests || [];
        },
        error: (error) => {
          console.error('Error loading weekly report:', error);
          let errorMessage = 'Failed to load weekly report. ';
          if (error.status === 0) {
            errorMessage += 'Server is not reachable.';
          } else if (error.status === 404) {
            errorMessage += 'Report endpoint not found.';
          } else if (error.status === 400) {
            errorMessage += 'Invalid date format.';
          } else {
            errorMessage += `Server error: ${error.status}`;
          }
          alert(errorMessage);
        }
      });
    } else {
      alert('Please select a week start date.');
    }
  }

  navigateToBookings(): void {
    this.router.navigate(['/bookings']);
  }
}
