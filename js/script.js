// ===============================
// UTPX Countdown
// ===============================

// Set your launch date here
const launchDate = new Date("16 September, 2026 00:00:00").getTime();

const days = document.getElementById("days");
const hours = document.getElementById("hours");
const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");

function updateCountdown() {
    const now = new Date().getTime();

    const distance = launchDate - now;

    if (distance <= 0) {
        clearInterval(timer);

        document.querySelector("h1").textContent = "We're Live";

        document.querySelector(".subtitle").textContent =
            "Thanks for waiting. UTPX is officially live.";

        document.getElementById("countdown").style.display = "none";

        return;
    }

    const d = Math.floor(distance / (1000 * 60 * 60 * 24));

    const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

    const s = Math.floor((distance % (1000 * 60)) / 1000);

    days.textContent = String(d).padStart(2, "0");
    hours.textContent = String(h).padStart(2, "0");
    minutes.textContent = String(m).padStart(2, "0");
    seconds.textContent = String(s).padStart(2, "0");
}

// Run immediately
updateCountdown();

// Update every second
const timer = setInterval(updateCountdown, 1000);

// ===============================
// Fade In Animation
// ===============================

window.addEventListener("load", () => {
    document.body.animate(
        [
            {
                opacity: 0,
            },
            {
                opacity: 1,
            },
        ],
        {
            duration: 1000,
            easing: "ease",
        },
    );
});
