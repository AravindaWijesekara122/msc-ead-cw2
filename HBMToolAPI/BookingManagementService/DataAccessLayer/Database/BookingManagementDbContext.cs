using DataAccessLayer.Models;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Reflection.Emit;

namespace BookingManagement.Data.Context;

public class BookingManagementDbContext : DbContext
{
    public BookingManagementDbContext(DbContextOptions<BookingManagementDbContext> options) : base(options) { }

    public DbSet<Booking> Bookings { get; set; }
    public DbSet<Room> Rooms { get; set; }
    public DbSet<SpecialRequest> SpecialRequests { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        // Booking ↔ Room (1-to-1)
        modelBuilder.Entity<Booking>()
            .HasOne(b => b.Room)
            .WithOne(r => r.Booking)
            .HasForeignKey<Room>(r => r.BookingId)
            .OnDelete(DeleteBehavior.Cascade);

        // Booking ↔ SpecialRequest (1-to-1)
        modelBuilder.Entity<Booking>()
            .HasOne(b => b.SpecialRequest)
            .WithOne(sr => sr.Booking)
            .HasForeignKey<SpecialRequest>(sr => sr.BookingId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<Room>()
            .HasIndex(r => r.Id)
            .IsUnique();
    }

}
