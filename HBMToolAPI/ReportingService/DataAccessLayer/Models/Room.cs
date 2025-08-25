using System;

namespace DataAccessLayer.Models
{
    public class Room
    {
        public int Id { get; set; }
        public string RoomType { get; set; }
        public int Capacity { get; set; }
        public int PricePerNight { get; set; }
        public int? BookingId { get; set; }
        public Booking? Booking { get; set; }
    }
}
