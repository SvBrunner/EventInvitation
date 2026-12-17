using Microsoft.AspNetCore.Mvc;

namespace event_invitation.Event;

public static class EventEndpointMapper
{
    public static void MapEventEndpoints(this IEndpointRouteBuilder app)
    {
        app.MapPost("event/attendees", (AppDbContext ctx, [FromBody] JoinRequest req) =>
        {
            
            Console.WriteLine($"{req.Name} joins and brings {req.Gift}");
            ctx.EventAttendees.Add(new EventAttendee(0, req.Name, req.Gift));
            ctx.SaveChanges();
        });

        app.MapGet("event/attendees",
            (AppDbContext ctx) => ctx.EventAttendees.ToList());
    }
}