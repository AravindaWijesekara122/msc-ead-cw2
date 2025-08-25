using DataAccessLayer.Models;
namespace DataAccessLayer.Database
{
    public sealed class InMemoryDatabase
    {
        private static readonly Lazy<InMemoryDatabase> lazy =
            new(() => new InMemoryDatabase());

        public static InMemoryDatabase Instance => lazy.Value;

        public List<Booking> Bookings { get; }
        public List<Room> Rooms { get; }
        public List<SpecialRequest> SpecialRequests { get; }

        private InMemoryDatabase()
        {
            Bookings = new List<Booking>();
            Rooms = new List<Room>();
            SpecialRequests = new List<SpecialRequest>();

            SeedData();
        }

        private void SeedData()
        {
            var booking1 = new Booking
            {
                Id = 1,
                UserName = "Amal",
                CheckInDate = DateTime.Today,
                CheckOutDate = DateTime.Today.AddDays(2),
                IsRecurring = false
            };

            var room1 = new Room { Id = 1, RoomType = "Single", Capacity = 2, PricePerNight = 150, BookingId = booking1.Id };
            var request1 = new SpecialRequest { Id = 1, BookingId = booking1.Id, RequestDate = DateTime.Today.AddDays(1), Description = "Veg meal" };

            booking1.Room = room1;
            booking1.SpecialRequest = request1;

            Bookings.Add(booking1);
            Rooms.Add(room1);
            SpecialRequests.Add(request1);


            var booking2 = new Booking
            {
                Id = 2,
                UserName = "Nimal",
                CheckInDate = DateTime.Today,
                CheckOutDate = DateTime.Today.AddDays(2),
                IsRecurring = false
            };

            var room2 = new Room { Id = 2, RoomType = "Double", Capacity = 4, PricePerNight = 300, BookingId = booking2.Id };
            var request2 = new SpecialRequest { Id = 2, BookingId = booking2.Id, RequestDate = DateTime.Today.AddDays(2), Description = "Non-veg meal" };

            booking2.Room = room2;
            booking2.SpecialRequest = request2;

            Bookings.Add(booking2);
            Rooms.Add(room2);
            SpecialRequests.Add(request2);
        }
    }
}
