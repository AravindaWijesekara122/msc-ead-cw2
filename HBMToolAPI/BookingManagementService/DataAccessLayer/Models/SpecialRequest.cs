using System;

namespace DataAccessLayer.Models
{
    public class SpecialRequest
    {
        public int Id { get; set; }

        public DateTime RequestDate { get; set; }
        public string Description { get; set; } = string.Empty;

        public int? BookingId { get; set; }
        public Booking? Booking { get; set; }
    }
}
