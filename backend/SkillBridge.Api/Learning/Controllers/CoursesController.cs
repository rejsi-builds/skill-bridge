using Microsoft.AspNetCore.Mvc;
using SkillBridge.Api.Learning.Services;
using SkillBridge.Api.Models;

namespace SkillBridge.Api.Learning.Controllers;

[ApiController]
[Route("api/courses")]
public class CoursesController : ControllerBase
{
    private readonly CourseService courseService;

    public CoursesController(CourseService courseService)
    {
        this.courseService = courseService;
    }

    // api endpoint: GET /api/courses
    [HttpGet]
    public List<Course> GetCourses()
    {
        return courseService.GetPublishedCourses();
    }
}