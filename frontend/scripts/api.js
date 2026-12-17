const baseUrl = window.APP_CONFIG?.apiBaseUrl ?? "http://localhost:5162";

async function getAttendees() {
    const response = await fetch(baseUrl + "/event/attendees");

    if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
    }

    return await response.json();
}

async function createAttendee(name, gift) {
    const response = await fetch(baseUrl + "/event/attendees", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name, gift: gift })
    });

    if (!response.ok) {
        throw new Error(`Response status: ${response.status}`);
    }
}
