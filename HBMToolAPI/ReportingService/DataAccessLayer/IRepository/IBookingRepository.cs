using DataAccessLayer.Models;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace DataAccessLayer.IRepository
{
    public interface IBookingRepository
    {
        Task<IEnumerable<Booking>> GetBookingsWithRequestsForWeekAsync(DateTime start, DateTime end);
    }
}
