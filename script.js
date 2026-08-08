/* ==========================================
        Relationship Counter
========================================== */

const startDate = new Date("2026-07-12T00:00:00");

function updateCounter(){

    const now = new Date();

    const difference = now - startDate;

    const days = Math.floor(difference / (1000*60*60*24));

    const hours = Math.floor((difference % (1000*60*60*24))/(1000*60*60));

    const minutes = Math.floor((difference % (1000*60*60))/(1000*60));

    const seconds = Math.floor((difference % (1000*60))/1000);

    document.getElementById("countdown").innerHTML = `
        ❤️ ${days} Days <br>
        ⏰ ${hours} Hours <br>
        ⌛ ${minutes} Minutes <br>
        💖 ${seconds} Seconds
    `;
}

updateCounter();
setInterval(updateCounter, 1000);
/* Surprise Button */

function showLove() {
    const message = document.getElementById("loveMessage");

    message.style.display = "block";

    message.scrollIntoView({
        behavior: "smooth"
    });
}

/* Music */

const music = document.getElementById("music");

function toggleMusic() {
    if (music.paused) {
        music.play();
    } else {
        music.pause();
    }
}