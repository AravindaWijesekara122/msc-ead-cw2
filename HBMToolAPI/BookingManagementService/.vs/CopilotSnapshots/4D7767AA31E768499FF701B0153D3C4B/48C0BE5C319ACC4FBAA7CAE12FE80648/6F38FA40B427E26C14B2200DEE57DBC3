using BusinessLogicLayer.DTOs;
using BusinessLogicLayer.Interfaces;
using DataAccessLayer.IRepository;
using DataAccessLayer.Models;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace BusinessLogicLayer.Services
{
    public class RoomService : IRoomService
    {
        private readonly IRoomRepository _roomRepository;

        public RoomService(IRoomRepository roomRepository)
        {
            _roomRepository = roomRepository;
        }

        public async Task<RoomDto> AddRoomAsync(RoomDto roomDto)
        {
            var room = MapToEntity(roomDto);
            var created = await _roomRepository.AddAsync(room);
            return MapToDto(created);
        }

        public async Task<RoomDto?> GetRoomByIdAsync(int id)
        {
            var room = await _roomRepository.GetAsync(id);
            return room == null ? null : MapToDto(room);
        }

        public async Task<List<RoomDto>> GetAllRoomsAsync()
        {
            var rooms = await _roomRepository.GetAllAsync();
            return rooms.Select(MapToDto).ToList();
        }

        public async Task<List<RoomDto>> GetRoomsByBookingIdAsync(int bookingId)
        {
            var rooms = await _roomRepository.GetByBookingIdAsync(bookingId);
            return rooms.Select(MapToDto).ToList();
        }

        public async Task UpdateRoomAsync(RoomDto roomDto)
        {
            var room = MapToEntity(roomDto);
            await _roomRepository.UpdateAsync(room);
        }

        public async Task DeleteRoomAsync(int roomId)
        {
            await _roomRepository.DeleteAsync(roomId);
        }

        private static RoomDto MapToDto(Room room)
        {
            return new RoomDto
            {
                Id = room.Id,
                RoomType = room.RoomType,
                Capacity = room.Capacity,
                PricePerNight = room.PricePerNight
            };
        }

        private static Room MapToEntity(RoomDto dto)
        {
            return new Room
            {
                Id = dto.Id,
                RoomType = dto.RoomType,
                Capacity = dto.Capacity,
                PricePerNight = dto.PricePerNight
            };
        }
    }
}
