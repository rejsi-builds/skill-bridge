using Microsoft.EntityFrameworkCore;
using SkillBridge.Api.Data;
using SkillBridge.Api.Learning.Services;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddSingleton<CourseService>(); // change to AddScoped with the DB

builder.Services.AddDbContext<AppDbContext>(options => options.UseSqlite("Data Source = skillbridge.db"));

var app = builder.Build();

// add the demo courses to the database
using (var scope = app.Services.CreateScope())
{
    DemoData.Add(scope.ServiceProvider.GetRequiredService<AppDbContext>());
}

app.MapControllers();
app.Run();