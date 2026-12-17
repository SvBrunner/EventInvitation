using Microsoft.EntityFrameworkCore;

namespace event_invitation.Event;

public record EventAttendee(int Id, string Name, string Gift);
