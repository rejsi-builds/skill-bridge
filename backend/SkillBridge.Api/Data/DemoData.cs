using SkillBridge.Api.Models;

namespace SkillBridge.Api.Data;

public static class DemoData
{
    // adds the demo courses only if the table is empty
    public static void Add(AppDbContext db)
    {
        if (db.Courses.Any())
            return;

        Course python = NewCourse("Python for Beginners", "Sarah Miller", "Programming", "Beginner", "bi-code-slash",
            "Learn the fundamentals of Python programming.");
        python.Chapters.Add(NewChapter("Chapter 1: Introduction",
            NewLesson("Lesson 1: Getting Started", 10, "Install Python and run print('Hello, world!')."),
            NewLesson("Lesson 2: Basic Concepts", 15, "A variable stores a value, for example age = 20.")));

        Lesson loops = NewLesson("Lesson 4: Loops", 18, "A loop repeats code.");
        loops.FileName = "python-loops-cheatsheet.pdf";
        loops.FileURL = "files/python-loops-cheatsheet.pdf";
        python.Chapters.Add(NewChapter("Chapter 2: Control Flow",
            NewLesson("Lesson 3: If Statements", 12, "An if statement runs code only when a condition is true."),
            loops));

        python.Assignments.Add(NewAssignment("Number guessing game", "Paste your Python code and explain how it works.", 7));
        python.Assignments.Add(NewAssignment("Simple calculator", "Upload your calculator as a .py file.", 14));
        python.Webinars.Add(NewWebinar("Live Q&A: Functions", 1, 10));
        python.Webinars.Add(NewWebinar("Live coding: Loops", 8, 10));

        Course photography = NewCourse("Photography Basics", "Marco Rossi", "Photography", "Beginner", "bi-camera",
            "Learn composition, lighting and photography.");
        photography.Chapters.Add(NewChapter("Chapter 1: The Camera",
            NewLesson("Lesson 1: Camera Types", 10, "Compact, DSLR, mirrorless and smartphone cameras."),
            NewLesson("Lesson 2: Exposure Triangle", 20, "Aperture, shutter speed and ISO."),
            NewLesson("Lesson 3: Focus Modes", 12, "Single focus and continuous focus.")));
        photography.Assignments.Add(NewAssignment("Rule of thirds", "Upload a .zip with 5 photos.", 5));
        photography.Webinars.Add(NewWebinar("Live shoot: Natural Light", 2, 16));

        Course html = NewCourse("Intro to HTML", "Elena Petrova", "Programming", "Beginner", "bi-filetype-html",
            "Build your first web page from scratch.");
        html.Chapters.Add(NewChapter("Chapter 1: The Basics",
            NewLesson("Lesson 1: Tags and Elements", 10, "HTML pages are built from elements."),
            NewLesson("Lesson 2: Links and Images", 12, "Use the a and img elements.")));
        html.Assignments.Add(NewAssignment("Build a personal page", "Upload your index.html file.", 10));

        Course design = NewCourse("UI/UX Fundamentals", "Elena Petrova", "Design", "Intermediate", "bi-palette",
            "Discover the principles of user interface design.");
        design.Chapters.Add(NewChapter("Chapter 1: Design Principles",
            NewLesson("Lesson 1: Layout and Spacing", 14, "Group related things together."),
            NewLesson("Lesson 2: Color and Typography", 16, "Pick one main color and one accent color.")));
        design.Assignments.Add(NewAssignment("Redesign a login page", "Upload a screenshot of your design.", 14));
        design.Webinars.Add(NewWebinar("Wireframing workshop", 3, 12));

        Course spanish = NewCourse("Spanish for Travelers", "Lucia Fernandez", "Languages", "Beginner", "bi-translate",
            "Useful phrases for your next trip.");
        spanish.Chapters.Add(NewChapter("Chapter 1: First Words",
            NewLesson("Lesson 1: Greetings", 8, "Hola = Hello. Adiós = Goodbye."),
            NewLesson("Lesson 2: Ordering Food", 12, "La cuenta, por favor = The bill, please.")));
        spanish.Assignments.Add(NewAssignment("Order a meal in Spanish", "Write the conversation.", 10));

        // a draft, so students must not see it
        Course git = NewCourse("Git for Teams", "Alex Johnson", "Programming", "Intermediate", "bi-code-slash",
            "Branches, merges and pull requests.");
        git.Status = "Draft";

        // saved one by one, so the IDs follow this order (Python = 1)
        foreach (Course course in new[] { python, photography, html, design, spanish, git })
        {
            db.Courses.Add(course);
            db.SaveChanges();
        }
    }

    private static Course NewCourse(string title, string lecturer, string category, string difficulty, string icon, string description)
    {
        return new Course
        {
            Title = title,
            Lecturer = lecturer,
            LecturerEmail = lecturer.ToLower().Replace(" ", ".") + "@epoka.edu.al",
            Category = category,
            Difficulty = difficulty,
            Icon = icon,
            Description = description
        };
    }

    private static Chapter NewChapter(string title, params Lesson[] lessons)
    {
        Chapter chapter = new Chapter { Title = title };
        chapter.Lessons.AddRange(lessons);
        return chapter;
    }

    private static Lesson NewLesson(string title, int minutes, string text)
    {
        return new Lesson { Title = title, Minutes = minutes, Text = text };
    }

    // dueInDays and inDays are counted from the day the data is added
    private static Assignment NewAssignment(string title, string details, int dueInDays)
    {
        return new Assignment { Title = title, Details = details, DueDate = DateOnly.FromDateTime(DateTime.Today).AddDays(dueInDays) };
    }

    private static Webinar NewWebinar(string title, int inDays, int hour)
    {
        return new Webinar { Title = title, Date = DateOnly.FromDateTime(DateTime.Today).AddDays(inDays), Time = new TimeOnly(hour, 0) };
    }
}