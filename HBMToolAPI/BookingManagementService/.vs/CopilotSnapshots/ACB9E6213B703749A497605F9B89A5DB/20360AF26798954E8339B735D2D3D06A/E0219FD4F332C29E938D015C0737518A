using DataAccessLayer.Models;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace DataAccessLayer.IRepository
{
    public interface IRoomRepository
    {
        Task<Room> AddAsync(Room room);
        Task<Room?> GetAsync(int id);
        Task<IEnumerable<Room>> GetAllAsync();
        Task<IEnumerable<Room>> GetByBookingIdAsync(int bookingId);
        Task UpdateAsync(Room room);
        Task DeleteAsync(int id);
    }
}

