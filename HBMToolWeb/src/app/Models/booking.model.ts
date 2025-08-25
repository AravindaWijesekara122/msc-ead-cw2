export interface Booking {
  id: number;
  userName: string;
  checkInDate: string;
  checkOutDate: string;
  isRecurring: boolean;
  room: Room;
  specialRequest: SpecialRequest;
}

export interface Room {
  id: number;
  roomType: string;
  capacity: number;
  pricePerNight: number;
}

export interface SpecialRequest {
  id: number;
  requestDate: string;
  description: string;
}

export interface BookingCreateRequest {
  userName: string;
  checkInDate: string;
  checkOutDate: string;
  isRecurring: boolean;
  room: {
    roomType: string;
    capacity: number;
    pricePerNight: number;
  };
  specialRequest: {
    requestDate: string;
    description: string;
  };
}
