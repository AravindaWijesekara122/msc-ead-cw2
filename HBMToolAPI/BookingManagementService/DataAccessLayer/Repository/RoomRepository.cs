using BookingManagement.Data.Context;
using DataAccessLayer.IRepository;
using DataAccessLayer.Models;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace DataAccessLayer.Repository
{
    public class RoomRepository : IRoomRepository
    {
        private readonly BookingManagementDbContext _context;

        public RoomRepository(BookingManagementDbContext context)
        {
            _context = context;
        }

        public async Task<Room> AddAsync(Room room)
        {
            _context.Rooms.Add(room);
            await _context.SaveChangesAsync();
            return room;
        }

        public async Task<Room?> GetAsync(int id)
        {
            return await _context.Rooms
                .Include(r => r.Booking)
                .FirstOrDefaultAsync(r => r.Id == id);
        }

        public async Task<IEnumerable<Room>> GetAllAsync()
        {
            return await _context.Rooms
                .Include(r => r.Booking)
                .ToListAsync();
        }

        public async Task<IEnumerable<Room>> GetByBookingIdAsync(int bookingId)
        {
            return await _context.Rooms
                .Where(r => r.BookingId == bookingId)
                .Include(r => r.Booking)
                .ToListAsync();
        }

        public async Task UpdateAsync(Room room)
        {
            _context.Rooms.Update(room);
            await _context.SaveChangesAsync();
        }

        public async Task DeleteAsync(int id)
        {
            var room = await _context.Rooms.FindAsync(id);
            if (room != null)
            {
                _context.Rooms.Remove(room);
                await _context.SaveChangesAsync();
            }
        }
    }
}

