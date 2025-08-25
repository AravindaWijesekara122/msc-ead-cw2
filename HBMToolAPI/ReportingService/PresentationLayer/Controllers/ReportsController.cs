using BusinessLogicLayer.Interfaces;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Threading.Tasks;

[ApiController]
[Route("api/reports")]
public class ReportsController : ControllerBase
{
    private readonly IReportService _reportService;

    public ReportsController(IReportService reportService)
    {
        _reportService = reportService;
    }

    [HttpGet("full-weekly-report")]
    public async Task<IActionResult> GetFullWeeklyReport([FromQuery] DateTime startDate)
    {
        var report = await _reportService.GetFullWeeklyReportAsync(startDate);
        return Ok(report);
    }
}

