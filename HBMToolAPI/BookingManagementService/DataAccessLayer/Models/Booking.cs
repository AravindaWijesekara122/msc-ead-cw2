using System;

namespace DataAccessLayer.Models
{
    public class Booking
    {
        public int Id { get; set; }
        public string UserName { get; set; } = string.Empty;
        public DateTime CheckInDate { get; set; }
        public DateTime CheckOutDate { get; set; }
        public bool IsRecurring { get; set; }

        // One-to-one relationship
        public Room? Room { get; set; }
        public SpecialRequest? SpecialRequest { get; set; }
    }
}
