using event_invitation.Event;
using Microsoft.EntityFrameworkCore;

namespace event_invitation;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<EventAttendee> EventAttendees { get; set; } 


}