let clicks = 0;
const button = document.getElementById("btn");
const message = document.getElementById("message");

button.addEventListener("click", function () {
    clicks++;
    message.textContent = "JavaScript works! Clicks: " + clicks;
});
