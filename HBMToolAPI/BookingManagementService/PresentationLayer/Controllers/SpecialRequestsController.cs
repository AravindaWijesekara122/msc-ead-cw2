using BusinessLogicLayer.DTOs;
using BusinessLogicLayers;
using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;

namespace Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class SpecialRequestsController : ControllerBase
    {
        private readonly ISpecialRequestService _specialRequestService;

        public SpecialRequestsController(ISpecialRequestService specialRequestService)
        {
            _specialRequestService = specialRequestService;
        }

        [HttpGet("booking/{bookingId}")]
        public async Task<IActionResult> GetByBookingId(int bookingId)
        {
            var requests = await _specialRequestService.GetRequestsByBookingIdAsync(bookingId);
            return Ok(requests);
        }
        
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var requests = await _specialRequestService.GetAllRequestsAsync();
            return Ok(requests);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var request = await _specialRequestService.GetRequestByIdAsync(id);
            return request != null ? Ok(request) : NotFound();
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] SpecialRequestDto requestDto)
        {
            if (id != requestDto.Id)
                return BadRequest();

            await _specialRequestService.UpdateRequestAsync(requestDto);
            return Ok(new { message = "Special request updated successfully" });
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] SpecialRequestDto requestDto)
        {
            await _specialRequestService.AddRequestAsync(requestDto);
            return Ok(new { message = "Special request created successfully", specialRequest = requestDto });
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            await _specialRequestService.DeleteRequestAsync(id);
            return Ok(new { message = "Special request deleted successfully" });
        }
    }
}

