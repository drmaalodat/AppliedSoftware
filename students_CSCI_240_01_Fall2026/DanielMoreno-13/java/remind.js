const savedappointment = localStorage.getItem("appointment");

const appointment = JSON.parse(savedappointment);

const displayappointment = document.getElementById("bookingappointment");

if (appointment) {

    displayappointment.innerHTML = `
    
        <p>${appointment.business}</p>
        <p>${appointment.date}</p>
        <p>${appointment.time}</p>
        <p>${appointment.name}</p>
        <p>${appointment.email}</p>
        <p>${appointment.tel}</p>
    `;
}