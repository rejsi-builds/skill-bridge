using SkillBridge.Api.Learning.Services;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddScoped<CourseService>();

var app = builder.Build();

app.MapControllers();
app.Run();