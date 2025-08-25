using System;

namespace BusinessLogicLayer.DTOs
{
    public class BookingDto
    {
        public int Id { get; set; }
        public string UserName { get; set; } = string.Empty;
        public DateTime CheckInDate { get; set; }
        public DateTime CheckOutDate { get; set; }
        public bool IsRecurring { get; set; }
        public RoomDto? Room { get; set; }
        public SpecialRequestDto? SpecialRequest { get; set; }
    }

    public class RoomDto
    {
        public int Id { get; set; }
        public string RoomType { get; set; } = string.Empty;
        public int Capacity { get; set; }
        public int PricePerNight { get; set; }
    }

    public class SpecialRequestDto
    {
        public int Id { get; set; }
        public DateTime RequestDate { get; set; }
        public string Description { get; set; } = string.Empty;
    }
}
