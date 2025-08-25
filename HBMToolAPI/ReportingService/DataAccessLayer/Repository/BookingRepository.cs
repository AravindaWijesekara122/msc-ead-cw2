using BookingManagement.Data.Context;
using DataAccessLayer.IRepository;
using DataAccessLayer.Models;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace DataAccessLayer.Repository
{
    public class BookingRepository : IBookingRepository
    {
        private readonly BookingManagementDbContext _context;

        public BookingRepository(BookingManagementDbContext context)
        {
            _context = context;
        }

        public async Task<IEnumerable<Booking>> GetBookingsWithRequestsForWeekAsync(DateTime start, DateTime end)
        {
            return await _context.Bookings
                .Include(b => b.Room)
                .Include(b => b.SpecialRequest)
                .Where(b => b.CheckInDate.Date >= start.Date && b.CheckInDate.Date <= end.Date)
                .ToListAsync();
        }
    }
}

