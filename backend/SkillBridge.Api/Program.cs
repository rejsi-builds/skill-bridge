using SkillBridge.Api.Learning.Services;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddSingleton<CourseService>(); // change to AddScoped with the DB

var app = builder.Build();

app.MapControllers();
app.Run();