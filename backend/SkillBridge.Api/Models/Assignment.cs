namespace SkillBridge.Api.Models;

public class Assignment
{
    public int ID { get; set; }
    public int CourseID { get; set; }
    public string Title { get; set; } = "";
    public string Details { get; set; } = "";
    public DateOnly DueDate { get; set; }
}