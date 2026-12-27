namespace SkillBridge.Api.Models;

public class Lesson
{
    public int ID { get; set; }
    public int ChapterID { get; set; }
    public string Title { get; set; } = "";
    public int Minutes { get; set; }
    public string Text { get; set; } = "";
    public string? FileName { get; set; }   // null = no file
    public string? FileURL { get; set; }
}
