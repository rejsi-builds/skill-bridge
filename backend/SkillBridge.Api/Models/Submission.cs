namespace SkillBridge.Api.Models;

public class Submission
{
    public int ID { get; set; }
    public int EnrollmentID { get; set; }
    public int AssignmentID { get; set; }
    public string Text { get; set; } = "";
    public string FileName { get; set; } = "";
}
