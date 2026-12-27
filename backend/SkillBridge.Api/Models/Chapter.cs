namespace SkillBridge.Api.Models;

public class Chapter
{
    public int ID { get; set; }
    public int CourseID { get; set; }
    public string Title { get; set; } = "";
    public List<Lesson> Lessons { get; set; } = new();
}