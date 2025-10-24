document.getElementById('ticketForm').addEventListener('submit', function(e) {
    e.preventDefault(); // prevent form from submitting

    // Get form values
    const name = document.getElementById('name').value;
    const age = document.getElementById('age').value;
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;
    const seats = document.getElementById('seats').value;
    const seatType = document.getElementById('seatType').value;
    const fromPlace = document.getElementById('fromPlace').value;
    const toPlace = document.getElementById('toPlace').value;
    const reachTime = document.getElementById('reachTime').value;

    // Display result
    const resultDiv = document.getElementById('result');
    resultDiv.innerHTML = `
        <h2>Ticket Details</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Age:</strong> ${age}</p>
        <p><strong>Date:</strong> ${date}</p>
        <p><strong>Time:</strong> ${time}</p>
        <p><strong>Number of Seats:</strong> ${seats}</p>
        <p><strong>Seat Type:</strong> ${seatType}</p>
        <p><strong>From:</strong> ${fromPlace}</p>
        <p><strong>To:</strong> ${toPlace}</p>
        <p><strong>Estimated Reach Time:</strong> ${reachTime}</p>
    `;

    // Clear form
    document.getElementById('ticketForm').reset();
});
