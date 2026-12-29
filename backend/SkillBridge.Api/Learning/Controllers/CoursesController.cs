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
        Course? course = courseService.GetMyCourse(id);

        if (course == null)
            return NotFound();

        return course;
    }

    // api endpoint: GET /api/courses/1/assignments
    [HttpGet("{id}/assignments")]
    public ActionResult<List<Assignment>> GetAssignments(int id)
    {
        Course? course = courseService.GetMyCourse(id);

        if (course == null)
            return NotFound();

        return course.Assignments;
    }

    // api endpoint: GET /api/courses/mine
    [HttpGet("mine")]
    public List<Course> GetMyCourses()
    {
        return courseService.GetMyCourses();
    }

    // api endpoint: POST /api/courses/1/enroll
    [HttpPost("{id}/enroll")]
    public ActionResult Enroll(int id)
    {
        if (courseService.GetMyCourse(id) != null)
            return Conflict("You already take this course.");

        Course? course = courseService.GetPublishedCourse(id);

        if (course == null)
            return NotFound();

        if (courseService.IsFull(course))
            return Conflict("This course is full.");

        courseService.Enroll(course);
        return Ok("You are enrolled.");
    }
}