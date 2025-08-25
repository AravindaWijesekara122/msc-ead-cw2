using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace BusinessLogicLayer.DTOs.ReportDTOs
{
    public class DailySpecialRequestDto
    {
        public DateTime RequestDate { get; set; }
        public List<SpecialRequestDetailDto> SpecialRequests { get; set; }
    }
}
