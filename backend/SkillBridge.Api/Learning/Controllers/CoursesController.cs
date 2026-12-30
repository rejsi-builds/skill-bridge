using Microsoft.AspNetCore.Mvc;
using SkillBridge.Api.Learning.Requests;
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

    // api endpoint: GET /api/courses or GET /api/courses?category=Design
    [HttpGet]
    public List<Course> GetCourses(string? category)
    {
        return courseService.GetPublishedCourses(category);
    }

    // api endpoint: GET /api/courses/1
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

    // api endpoint: GET /api/courses/1/progress
    [HttpGet("{id}/progress")]
    public ActionResult<Enrollment> GetProgress(int id)
    {
        Course? course = courseService.GetMyCourse(id);

        if (course == null)
            return NotFound();

        return courseService.GetEnrollment(course)!;
    }

    // api endpoint: PUT /api/courses/1/lessons/1/done
    [HttpPut("{id}/lessons/{lessonID}/done")]
    public ActionResult MarkDone(int id, int lessonID)
    {
        return SetDone(id, lessonID, true);
    }

    // api endpoint: DELETE /api/courses/1/lessons/1/done
    [HttpDelete("{id}/lessons/{lessonID}/done")]
    public ActionResult MarkNotDone(int id, int lessonID)
    {
        return SetDone(id, lessonID, false);
    }

    // handle lesson completion updates
    private ActionResult SetDone(int id, int lessonID, bool done)
    {
        Course? course = courseService.GetMyCourse(id);

        if (course == null || !courseService.HasLesson(course, lessonID))
            return NotFound();

        courseService.UpdateLessonProgress(courseService.GetEnrollment(course)!, lessonID, done);
        return NoContent();
    }

    // api endpoint: POST /api/courses/1/assignments/1/submission
    [HttpPost("{id}/assignments/{assignmentID}/submission")]
    public ActionResult Submit(int id, int assignmentID, SubmissionRequest submission)
    {
        Course? course = courseService.GetMyCourse(id);

        if (course == null || !course.Assignments.Exists(assignment => assignment.ID == assignmentID))
            return NotFound();

        string text = (submission.Text ?? "").Trim();
        string fileName = submission.FileName ?? "";

        if (text == "" && fileName == "")
            return BadRequest("Write an answer or choose a file.");

        courseService.Submit(courseService.GetEnrollment(course)!, assignmentID, text, fileName);
        return Ok("Submitted.");
    }

    // api endpoint: PUT /api/courses/1/review
    [HttpPut("{id}/review")]
    public ActionResult Review(int id, ReviewRequest review)
    {
        Course? course = courseService.GetMyCourse(id);

        if (course == null)
            return NotFound();

        Enrollment enrollment = courseService.GetEnrollment(course)!;

        if (!courseService.IsCompleted(course, enrollment))
            return Conflict("Finish the course first.");

        if (review.Rating < 1 || review.Rating > 5)
            return BadRequest("The rating must be from 1 to 5.");

        enrollment.Rating = review.Rating;
        enrollment.Comment = (review.Comment ?? "").Trim();
        return Ok("Review saved.");
    }

    // api endpoint: DELETE /api/courses/1/enroll
    [HttpDelete("{id}/enroll")]
    public ActionResult Leave(int id)
    {
        Course? course = courseService.GetMyCourse(id);

        if (course == null)
            return NotFound();

        if (courseService.IsCompleted(course, courseService.GetEnrollment(course)!))
            return Conflict("You can't leave a completed course.");

        courseService.Leave(course);
        return NoContent();
    }

    // api endpoint: DELETE /api/courses/1/assignments/1/submission
    [HttpDelete("{id}/assignments/{assignmentID}/submission")]
    public ActionResult Withdraw(int id, int assignmentID)
    {
        Course? course = courseService.GetMyCourse(id);

        if (course == null || !courseService.Withdraw(courseService.GetEnrollment(course)!, assignmentID))
            return NotFound();

        return NoContent();
    }
}