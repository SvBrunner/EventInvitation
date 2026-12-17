async function loadAttendees() {
    try {
        const attendees = await getAttendees();
        renderAttendees(attendees);
    } catch (error) {
        console.error("Fehler beim Laden der Attendees:", error);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("submissionForm");
    const werbebild = document.getElementById("werbebild");

    werbebild.style.display = "none";

    if (isRegistered()) {
        form.style.display = "none";
        showRandomImage(werbebild);
    }

    form.addEventListener("submit", async (event) => {
        event.preventDefault();

        const name = document.getElementById("identity").value.trim();
        const gift = document.getElementById("mitbringsel").value.trim();

        form.style.display = "none";
        showRandomImage(werbebild);

        try {
            await createAttendee(name, gift);
            markAsRegistered();
            await loadAttendees();
        } catch (error) {
            console.error("Fehler beim Anmelden:", error);
        }
    });

    loadAttendees();
});
