using BusinessLogicLayer.DTOs;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace BusinessLogicLayer.Interfaces
{
    public interface IRoomService
    {
        Task<RoomDto> AddRoomAsync(RoomDto roomDto);
        Task<RoomDto?> GetRoomByIdAsync(int id);
        Task<List<RoomDto>> GetAllRoomsAsync();
        Task<List<RoomDto>> GetRoomsByBookingIdAsync(int bookingId);
        Task UpdateRoomAsync(RoomDto roomDto);
        Task DeleteRoomAsync(int roomId);
    }
}
