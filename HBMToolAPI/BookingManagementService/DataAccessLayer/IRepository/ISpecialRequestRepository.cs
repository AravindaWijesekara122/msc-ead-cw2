using DataAccessLayer.Models;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace DataAccessLayer.IRepository
{
    public interface ISpecialRequestRepository
    {
        Task<SpecialRequest> AddAsync(SpecialRequest request);
        Task<SpecialRequest?> GetAsync(int id);
        Task<IEnumerable<SpecialRequest>> GetAllAsync();
        Task<IEnumerable<SpecialRequest>> GetByBookingIdAsync(int bookingId);
        Task UpdateAsync(SpecialRequest request);
        Task DeleteAsync(int id);
    }
}
