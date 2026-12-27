namespace SkillBridge.Api.Models;

public class Webinar
{
    public int ID { get; set; }
    public int CourseID { get; set; }
    public string Title { get; set; } = "";
    public string Description { get; set; } = "";
    public DateOnly Date { get; set; }
    public TimeOnly Time { get; set; }
    public int Duration { get; set; } = 60;
    public string Link { get; set; } = "";
    public bool Required { get; set; }
    public string Status { get; set; } = "Scheduled";
}
