export interface WeeklyReport {
  weeklyBookings: WeeklyBooking[];
  dailySpecialRequests: DailySpecialRequest[];
}

export interface WeeklyBooking {
  bookingId: number;
  userName: string;
  checkInDate: string;
  checkOutDate: string;
  roomIds: number[];
}

export interface DailySpecialRequest {
  requestDate: string;
  specialRequests: {
    bookingId: number;
    description: string;
  }[];
}
