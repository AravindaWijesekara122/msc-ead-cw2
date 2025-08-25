using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace DataAccessLayer.Migrations
{
    public partial class SetBookingIdNullinSpecialReq : Migration
    {
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_SpecialRequests_BookingId",
                table: "SpecialRequests");

            migrationBuilder.AlterColumn<int>(
                name: "BookingId",
                table: "SpecialRequests",
                type: "int",
                nullable: true,
                oldClrType: typeof(int),
                oldType: "int");

            migrationBuilder.CreateIndex(
                name: "IX_SpecialRequests_BookingId",
                table: "SpecialRequests",
                column: "BookingId",
                unique: true,
                filter: "[BookingId] IS NOT NULL");
        }

        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_SpecialRequests_BookingId",
                table: "SpecialRequests");

            migrationBuilder.AlterColumn<int>(
                name: "BookingId",
                table: "SpecialRequests",
                type: "int",
                nullable: false,
                defaultValue: 0,
                oldClrType: typeof(int),
                oldType: "int",
                oldNullable: true);

            migrationBuilder.CreateIndex(
                name: "IX_SpecialRequests_BookingId",
                table: "SpecialRequests",
                column: "BookingId",
                unique: true);
        }
    }
}
