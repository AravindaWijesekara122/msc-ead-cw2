using BusinessLogicLayer.DTOs;
using BusinessLogicLayer.Interfaces;
using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;

namespace Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class RoomsController : ControllerBase
    {
        private readonly IRoomService _roomService;

        public RoomsController(IRoomService roomService)
        {
            _roomService = roomService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var rooms = await _roomService.GetAllRoomsAsync();
            return Ok(rooms);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var room = await _roomService.GetRoomByIdAsync(id);
            return room != null ? Ok(room) : NotFound();
        }

        [HttpGet("booking/{bookingId}")]
        public async Task<IActionResult> GetByBookingId(int bookingId)
        {
            var rooms = await _roomService.GetRoomsByBookingIdAsync(bookingId);
            return Ok(rooms);
        }

        [HttpPost]
        public async Task<IActionResult> Create([FromBody] RoomDto roomDto)
        {
            var created = await _roomService.AddRoomAsync(roomDto);
            return Ok(new { message = "Room created successfully", room = created });
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] RoomDto roomDto)
        {
            if (id != roomDto.Id)
                return BadRequest();

            await _roomService.UpdateRoomAsync(roomDto);
            return Ok(new { message = "Room updated successfully" });
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            await _roomService.DeleteRoomAsync(id);
            return Ok(new { message = "Room deleted successfully" });
        }
    }
}

