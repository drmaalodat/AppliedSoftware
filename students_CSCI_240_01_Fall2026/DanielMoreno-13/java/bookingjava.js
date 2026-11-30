//Need to validate the information

//BOOKING ////////////////////////////////////////////////////////////////////
const form = document.getElementById("information");
const business = document.getElementById("business");
const date = document.getElementById("date");
const time = document.getElementById("time");
const name = document.getElementById("name");
const email = document.getElementById("email");
const tel = document.getElementById("tel");




business.addEventListener("change", function() {
    console.log("Selected: " + business.value);
});

date.addEventListener("change", function() {
    console.log("Selected: " + date.value);
});

time.addEventListener("change", function() {
    console.log("Selected: " + time.value);
});

name.addEventListener("change", function() {
    console.log("Selected: " + name.value);
});

email.addEventListener("change", function() {
    console.log("Selected: " + email.value);
});

tel.addEventListener("change", function() {
    console.log("Selected: " + tel.value);
});

form.addEventListener("submit", function(event) {

const appointment = {
    business: business.value,
    date: date.value,
    time: time.value,
    name: name.value,
    email: email.value,
    tel: tel.value
};

localStorage.setItem("appointment", JSON.stringify(appointment));

alert("Appointment Submitted")
});


