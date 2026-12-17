function renderAttendees(attendees) {
    const tbody = document.getElementById("attendeesTableBody");
    tbody.replaceChildren();

    attendees.forEach((attendee, index) => {
        const row = document.createElement("tr");

        const numberCell = document.createElement("th");
        numberCell.scope = "row";
        numberCell.textContent = index + 1;

        const nameCell = document.createElement("td");
        nameCell.textContent = attendee.name;

        const giftCell = document.createElement("td");
        giftCell.textContent = attendee.gift;

        row.append(numberCell, nameCell, giftCell);
        tbody.appendChild(row);
    });
}
