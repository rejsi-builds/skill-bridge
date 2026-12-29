using System.Text.Json.Serialization;

namespace SkillBridge.Api.Models;

public class Course
{
    public int ID { get; set; }
    public string Title { get; set; } = "";
    public string Lecturer { get; set; } = "";
    public string LecturerEmail { get; set; } = "";
    public string Category { get; set; } = "";
    public string Difficulty { get; set; } = "";
    public string Description { get; set; } = "";
    public string Icon { get; set; } = "bi-book";
    public string Status { get; set; } = "Published";
    public int Limit { get; set; }   // 0 = no limit

    public List<Chapter> Chapters { get; set; } = new();
    public List<Assignment> Assignments { get; set; } = new();
    public List<Webinar> Webinars { get; set; } = new();

    [JsonIgnore] // never send the list of students to the browser
    public List<Enrollment> Enrollments { get; set; } = new();
}
