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

    private const string CurrentEmail = "rhaxhiaj24@epoka.edu.al";
    private const string CurrentName = "Rejsi Haxhiaj";

    // "Take Course": published courses, not taken yet and not full, optionally by category
    public List<Course> GetPublishedCourses(string? category)
    {
        List<Course> published = new();

        foreach (Course course in courses)
        {
            if ((category == null || course.Category == category) && course.Status == "Published" && GetEnrollment(course) == null && !IsFull(course))
                published.Add(course);
        }

        return published;
    }

    // return null if there is no published course with this ID
    public Course? GetPublishedCourse(int id)
    {
        return courses.Find(course => course.ID == id && course.Status == "Published");
    }

    // return null if the student has not taken this course
    public Enrollment? GetEnrollment(Course course)
    {
        return course.Enrollments.Find(enrollment => enrollment.Email == CurrentEmail);
    }

    // find a course the student takes (it may be archived or a draft by now)
    public Course? GetMyCourse(int id)
    {
        return courses.Find(course => course.ID == id && GetEnrollment(course) != null);
    }

    // "My Courses": courses the student is enrolled in
    public List<Course> GetMyCourses()
    {
        List<Course> mine = new();

        foreach (Course course in courses)
        {
            if (GetEnrollment(course) != null)
                mine.Add(course);
        }

        return mine;
    }

    // check whether the course has reached its enrollment limit
    public bool IsFull(Course course)
    {
        return course.Limit > 0 && course.Enrollments.Count >= course.Limit;
    }

    public void Enroll(Course course)
    {
        course.Enrollments.Add(new Enrollment
        {
            CourseID = course.ID,
            Email = CurrentEmail,
            Name = CurrentName,
        });
    }

    // check if the course contains this lesson
    public bool HasLesson(Course course, int lessonID)
    {
        foreach (Chapter chapter in course.Chapters)
        {
            if (chapter.Lessons.Exists(lesson => lesson.ID == lessonID))
                return true;
        }

        return false;
    }

    public void UpdateLessonProgress(Enrollment enrollment, int lessonID, bool done)
    {
        enrollment.DoneLessons.RemoveAll(progress => progress.LessonID == lessonID);

        if (done)
            enrollment.DoneLessons.Add(new LessonProgress
            {
                LessonID = lessonID
            });
    }

    // resubmitting an assignment replaces the old submission
    public void Submit(Enrollment enrollment, int assignmentID, string text, string fileName)
    {
        enrollment.Submissions.RemoveAll(submission => submission.AssignmentID == assignmentID);
        enrollment.Submissions.Add(new Submission
        {
            AssignmentID = assignmentID,
            Text = text,
            FileName = fileName
        });
    }

    // check whether a course is completed
    public bool IsCompleted(Course course, Enrollment enrollment)
    {
        int total = 0;

        foreach (Chapter chapter in course.Chapters)
        {
            foreach (Lesson lesson in chapter.Lessons)
            {
                total++;

                if (!enrollment.DoneLessons.Exists(progress => progress.LessonID == lesson.ID))
                    return false;
            }
        }

        return total > 0;
    }

    public void Leave(Course course)
    {
        course.Enrollments.RemoveAll(enrollment => enrollment.Email == CurrentEmail);
    }

    // returns false if there was nothing to withdraw
    public bool Withdraw(Enrollment enrollment, int assignmentID)
    {
        return enrollment.Submissions.RemoveAll(submission => submission.AssignmentID == assignmentID) > 0;
    }
}