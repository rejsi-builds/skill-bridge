namespace SkillBridge.Api.Models;

// One student in one course. The review is saved here too.
public class Enrollment
{
    public int ID { get; set; }
    public int CourseID { get; set; }
    public string Email { get; set; } = "";
    public string Name { get; set; } = "";
    public int? Rating { get; set; }   // null = not reviewed
    public string Comment { get; set; } = "";

    public List<LessonProgress> DoneLessons { get; set; } = new();
    public List<Submission> Submissions { get; set; } = new();
}
