using BookingManagement.Data.Context;
using DataAccessLayer.IRepository;
using DataAccessLayer.Models;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace DataAccessLayer.Repository
{
    public class SpecialRequestRepository : ISpecialRequestRepository
    {
        private readonly BookingManagementDbContext _context;

        public SpecialRequestRepository(BookingManagementDbContext context)
        {
            _context = context;
        }

        public async Task<SpecialRequest> AddAsync(SpecialRequest request)
        {
            _context.SpecialRequests.Add(request);
            await _context.SaveChangesAsync();
            return request;
        }

        public async Task<SpecialRequest?> GetAsync(int id)
        {
            return await _context.SpecialRequests
                .Include(sr => sr.Booking)
                .FirstOrDefaultAsync(sr => sr.Id == id);
        }

        public async Task<IEnumerable<SpecialRequest>> GetAllAsync()
        {
            return await _context.SpecialRequests
                .Include(sr => sr.Booking)
                .ToListAsync();
        }

        public async Task<IEnumerable<SpecialRequest>> GetByBookingIdAsync(int bookingId)
        {
            return await _context.SpecialRequests
                .Where(sr => sr.BookingId == bookingId)
                .Include(sr => sr.Booking)
                .ToListAsync();
        }

        public async Task UpdateAsync(SpecialRequest request)
        {
            _context.SpecialRequests.Update(request);
            await _context.SaveChangesAsync();
        }

        public async Task DeleteAsync(int id)
        {
            var request = await _context.SpecialRequests.FindAsync(id);
            if (request != null)
            {
                _context.SpecialRequests.Remove(request);
                await _context.SaveChangesAsync();
            }
        }
    }
}
