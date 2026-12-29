namespace SkillBridge.Api.Learning.Requests;

// what the page sends when the student submits an assignment
public class SubmissionRequest
{
    public string? Text { get; set; }
    public string? FileName { get; set; }
}