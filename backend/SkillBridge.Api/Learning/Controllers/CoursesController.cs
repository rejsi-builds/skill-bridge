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

    // api endpoint: GET/ api/courses/1
    [HttpGet("{id}")]
    public ActionResult<Course> GetCourse(int id)
    {
        Course? course = courseService.GetPublishedCourse(id);

        if (course == null)
            return NotFound();

        return course;
    }

    // api endpoint: GET /api/courses/1/assignments
    [HttpGet("{id}/assignments")]
    public ActionResult<List<Assignment>> GetAssignments(int id)
    {
        Course? course = courseService.GetPublishedCourse(id);

        if (course == null)
            return NotFound();

        return course.Assignments;
    }
}