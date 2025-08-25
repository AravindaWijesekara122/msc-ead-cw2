using BusinessLogicLayer.DTOs;
using BusinessLogicLayers;
using DataAccessLayer.IRepository;
using DataAccessLayer.Models;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace BusinessLogicLayer.Services
{
    public class SpecialRequestService : ISpecialRequestService
    {
        private readonly ISpecialRequestRepository _requestRepository;

        public SpecialRequestService(ISpecialRequestRepository requestRepository)
        {
            _requestRepository = requestRepository;
        }

        public async Task<List<SpecialRequestDto>> GetAllRequestsAsync()
        {
            var requests = await _requestRepository.GetAllAsync();
            return requests.Select(MapToDto).ToList();
        }

        public async Task AddRequestAsync(SpecialRequestDto requestDto)
        {
            var request = MapToEntity(requestDto);
            await _requestRepository.AddAsync(request);
        }

        public async Task DeleteRequestAsync(int requestId)
        {
            await _requestRepository.DeleteAsync(requestId);
        }

        public async Task<SpecialRequestDto?> GetRequestByIdAsync(int requestId)
        {
            var request = await _requestRepository.GetAsync(requestId);
            return request == null ? null : MapToDto(request);
        }

        public async Task<List<SpecialRequestDto>> GetRequestsByBookingIdAsync(int bookingId)
        {
            var requests = await _requestRepository.GetByBookingIdAsync(bookingId);
            return requests.Select(MapToDto).ToList();
        }

        public async Task UpdateRequestAsync(SpecialRequestDto requestDto)
        {
            var request = MapToEntity(requestDto);
            await _requestRepository.UpdateAsync(request);
        }

        private static SpecialRequestDto MapToDto(SpecialRequest request)
        {
            return new SpecialRequestDto
            {
                Id = request.Id,
                RequestDate = request.RequestDate,
                Description = request.Description
            };
        }

        private static SpecialRequest MapToEntity(SpecialRequestDto dto)
        {
            return new SpecialRequest
            {
                Id = dto.Id,
                RequestDate = dto.RequestDate,
                Description = dto.Description
            };
        }
    }
}
