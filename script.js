// Countdown Timer
const weddingDate = new Date("June 20, 2026 16:00:00").getTime();

const countdownFunction = setInterval(function () {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("countdown").innerHTML =
        days + "d " + hours + "h " + minutes + "m " + seconds + "s ";

    if (distance < 0) {
        clearInterval(countdownFunction);
        document.getElementById("countdown").innerHTML = "We're Married!";
    }
}, 1000);


// RSVP Form
document.getElementById("rsvpForm").addEventListener("submit", function (e) {
    e.preventDefault();
    document.getElementById("responseMessage").innerText =
        "Thank you for your response!";
    this.reset();
});