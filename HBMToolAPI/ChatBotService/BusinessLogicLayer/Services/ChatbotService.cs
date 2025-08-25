using BusinessLogicLayer.Interfaces;
using DataAccessLayer.IRepository;
using System.Linq;
using System.Threading.Tasks;

namespace BusinessLogicLayer.Services
{
    public class ChatbotService : IChatbotService
    {
        private readonly IBookingRepository _bookingRepository;

        public ChatbotService(IBookingRepository bookingRepository)
        {
            _bookingRepository = bookingRepository;
        }

        public async Task<string> GetResponseAsync(string userMessage)
        {
            userMessage = userMessage.ToLower();

            if (userMessage.Contains("availability") || userMessage.Contains("available rooms"))
            {
                return await PredictAvailabilityAsync();
            }

            if (userMessage.Contains("price") || userMessage.Contains("pricing"))
            {
                return await PredictPricingAsync();
            }

            return "I'm sorry, I didn't understand your request. You can ask about future room availability or pricing trends.";
        }

        private async Task<string> PredictAvailabilityAsync()
        {
            var bookings = await _bookingRepository.GetAllAsync();
            var futureBookings = bookings
                .Where(b => b.CheckInDate >= System.DateTime.Today)
                .ToList();

            int totalRooms = 50; // Suppose we have 50 rooms
            var grouped = futureBookings
                .GroupBy(b => b.CheckInDate)
                .Select(g => new
                {
                    Date = g.Key,
                    BookedRooms = g.Count(b => b.Room != null),
                    AvailableRooms = totalRooms - g.Count(b => b.Room != null)
                })
                .ToList();

            if (grouped.Count == 0)
                return "There are currently no future bookings. All rooms appear to be available.";

            var nextDate = grouped.OrderBy(g => g.Date).First();
            return $"On {nextDate.Date:MMM dd}, we expect around {nextDate.AvailableRooms} rooms to be available.";
        }

        private async Task<string> PredictPricingAsync()
        {
            var bookings = await _bookingRepository.GetAllAsync();
            var futureBookings = bookings
                .Where(b => b.CheckInDate >= System.DateTime.Today)
                .ToList();

            if (!futureBookings.Any())
                return "No future bookings found. Pricing will likely remain at base rate.";

            var busyDays = futureBookings
                .GroupBy(b => b.CheckInDate)
                .OrderByDescending(g => g.Count())
                .Take(3)
                .Select(g => g.Key.ToString("MMM dd"))
                .ToList();

            return $"Based on booking trends, pricing might increase on busy days like {string.Join(", ", busyDays)}.";
        }
    }
}
