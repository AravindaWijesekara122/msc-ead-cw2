using BusinessLogicLayer.DTOs;
using BusinessLogicLayer.Interfaces;
using DataAccessLayer.IRepository;
using DataAccessLayer.Models;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace BusinessLogicLayer.Services
{
    public class BookingService : IBookingService
    {
        private readonly IBookingRepository _bookingRepository;

        public BookingService(IBookingRepository bookingRepository)
        {
            _bookingRepository = bookingRepository;
        }

        public async Task<List<BookingDto>> GetAllBookingsAsync()
        {
            var bookings = await _bookingRepository.GetAllAsync();
            return bookings.Select(MapToDto).ToList();
        }

        public async Task<BookingDto?> GetBookingByIdAsync(int id)
        {
            var booking = await _bookingRepository.GetAsync(id);
            return booking == null ? null : MapToDto(booking);
        }

        public async Task AddBookingAsync(BookingDto bookingDto)
        {
            var booking = MapToEntity(bookingDto);
            await _bookingRepository.AddAsync(booking);
        }

        public async Task UpdateBookingAsync(BookingDto bookingDto)
        {
            var booking = MapToEntity(bookingDto);
            await _bookingRepository.UpdateAsync(booking);
        }

        public async Task DeleteBookingAsync(int id)
        {
            await _bookingRepository.DeleteAsync(id);
        }

        private static BookingDto MapToDto(Booking booking)
        {
            return new BookingDto
            {
                Id = booking.Id,
                UserName = booking.UserName,
                CheckInDate = booking.CheckInDate,
                CheckOutDate = booking.CheckOutDate,
                IsRecurring = booking.IsRecurring,
                Room = booking.Room == null ? null : new RoomDto
                {
                    Id = booking.Room.Id,
                    RoomType = booking.Room.RoomType,
                    Capacity = booking.Room.Capacity,
                    PricePerNight = booking.Room.PricePerNight
                },
                SpecialRequest = booking.SpecialRequest == null ? null : new SpecialRequestDto
                {
                    Id = booking.SpecialRequest.Id,
                    RequestDate = booking.SpecialRequest.RequestDate,
                    Description = booking.SpecialRequest.Description
                }
            };
        }

        private static Booking MapToEntity(BookingDto dto)
        {
            return new Booking
            {
                Id = dto.Id,
                UserName = dto.UserName,
                CheckInDate = dto.CheckInDate,
                CheckOutDate = dto.CheckOutDate,
                IsRecurring = dto.IsRecurring,
                Room = dto.Room == null ? null : new Room
                {
                    Id = dto.Room.Id,
                    RoomType = dto.Room.RoomType,
                    Capacity = dto.Room.Capacity,
                    PricePerNight = dto.Room.PricePerNight
                },
                SpecialRequest = dto.SpecialRequest == null ? null : new SpecialRequest
                {
                    Id = dto.SpecialRequest.Id,
                    RequestDate = dto.SpecialRequest.RequestDate,
                    Description = dto.SpecialRequest.Description
                }
            };
        }
    }
}