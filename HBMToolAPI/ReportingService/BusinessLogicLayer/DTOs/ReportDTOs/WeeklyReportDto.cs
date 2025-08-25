using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BusinessLogicLayer.DTOs.ReportDTOs
{
    public class WeeklyReportDto
    {
        public List<BookingDetailDto> WeeklyBookings { get; set; }
        public List<DailySpecialRequestDto> DailySpecialRequests { get; set; }
    }
}
