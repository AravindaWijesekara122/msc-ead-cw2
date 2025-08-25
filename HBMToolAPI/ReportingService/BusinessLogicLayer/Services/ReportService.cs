using BusinessLogicLayer.DTOs.ReportDTOs;
using BusinessLogicLayer.Interfaces;
using DataAccessLayer.IRepository;
using System;
using System.Linq;
using System.Threading.Tasks;

namespace BusinessLogicLayer.Services
{
    public class ReportService : IReportService
    {
        private readonly IBookingRepository _bookingRepository;

        public ReportService(IBookingRepository bookingRepository)
        {
            _bookingRepository = bookingRepository;
        }

        public async Task<WeeklyReportDto> GetFullWeeklyReportAsync(DateTime startDate)
        {
            var endDate = startDate.AddDays(6);
            var bookings = await _bookingRepository.GetBookingsWithRequestsForWeekAsync(startDate, endDate);

            var bookingDetails = bookings.Select(b => new BookingDetailDto
            {
                BookingId = b.Id,
                UserName = b.UserName,
                CheckInDate = b.CheckInDate,
                CheckOutDate = b.CheckOutDate,
                RoomIds = b.Room != null ? new List<int> { b.Room.Id } : new List<int>()
            }).ToList();

            // Group special requests by their specific request date (not duplicated)
            var specialRequests = bookings
                .Where(b => b.SpecialRequest != null)
                .GroupBy(b => b.SpecialRequest.RequestDate)
                .Select(g => new DailySpecialRequestDto
                {
                    RequestDate = g.Key,
                    SpecialRequests = g.Select(b => new SpecialRequestDetailDto
                    {
                        BookingId = b.Id,
                        Description = b.SpecialRequest.Description
                    }).ToList()
                })
                .OrderBy(x => x.RequestDate)
                .ToList();

            return new WeeklyReportDto
            {
                WeeklyBookings = bookingDetails,
                DailySpecialRequests = specialRequests
            };
        }
    }
}
