namespace SkillBridge.Api.Learning.Requests;

// what the page sends when the student gives a review after completing a course
public class ReviewRequest
{
    public int Rating { get; set; }
    public string? Comment { get; set; }
}