using DataAccessLayer.Models;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace DataAccessLayer.IRepository
{
    public interface IBookingRepository
    {
        Task<Booking> AddAsync(Booking booking);
        Task<Booking?> GetAsync(int id);
        Task<IEnumerable<Booking>> GetAllAsync();
        Task UpdateAsync(Booking booking);
        Task DeleteAsync(int id);
        Task<IEnumerable<Booking>> GetBookingsWithRequestsForWeekAsync(DateTime start, DateTime end);
    }
}
