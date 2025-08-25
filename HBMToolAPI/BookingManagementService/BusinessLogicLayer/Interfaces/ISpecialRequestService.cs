using BusinessLogicLayer.DTOs;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace BusinessLogicLayers
{
    public interface ISpecialRequestService
    {
        Task<List<SpecialRequestDto>> GetRequestsByBookingIdAsync(int bookingId);
        Task<SpecialRequestDto?> GetRequestByIdAsync(int requestId);
        Task AddRequestAsync(SpecialRequestDto requestDto);
        Task DeleteRequestAsync(int requestId);
        Task UpdateRequestAsync(SpecialRequestDto requestDto);
        Task<List<SpecialRequestDto>> GetAllRequestsAsync();
    }
}