using SkillBridge.Api.Models;

namespace SkillBridge.Api.Learning.Services;

public class CourseService
{
    // dummy data, until we add the DB
    private readonly List<Course> courses = new()
    {
new Course { ID = 1, Title = "Python for Beginners", Lecturer = "Sarah Miller", Category = "Programming", Difficulty = "Beginner",
    Chapters = { new Chapter { ID = 1, CourseID = 1, Title = "Chapter 1: Introduction",
        Lessons = { new Lesson { ID = 1, ChapterID = 1, Title = "Lesson 1: Getting Started", Minutes = 10 } } } },
    Assignments = { new Assignment { ID = 1, CourseID = 1, Title = "Number guessing game", DueDate = DateOnly.FromDateTime(DateTime.Today).AddDays(7) } } },
        new Course { ID = 2, Title = "UI/UX Fundamentals", Lecturer = "Elena Petrova", Category = "Design", Difficulty = "Intermediate" },
        new Course { ID = 3, Title = "Git for Teams", Lecturer = "Alex Johnson", Category = "Programming", Difficulty = "Intermediate", Status = "Draft" }
    };

    // students only see published courses
    public List<Course> GetPublishedCourses()
    {
        List<Course> published = new();

        foreach (Course course in courses)
        {
            if (course.Status == "Published")
                published.Add(course);
        }

        return published;
    }

    // return null if there is no published course with this ID
    public Course? GetPublishedCourse(int id)
    {
        return courses.Find(course => course.ID == id && course.Status == "Published");
    }
}