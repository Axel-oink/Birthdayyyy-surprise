// ===============================
// Happy Birthday Pratiksha 💜
// ===============================

const startBtn = document.getElementById("startBtn");
const typing = document.getElementById("typing");
const letter = document.getElementById("letter");
const gallery = document.querySelector(".gallery");
const finalSection = document.querySelector(".final");
const confettiBtn = document.getElementById("confettiBtn");

const message =
"Every birthday deserves something unforgettable... so here's a little surprise made especially for you. 💜";

let i = 0;

function typeWriter() {
    if (i < message.length) {
        typing.textContent += message.charAt(i);
        i++;
        setTimeout(typeWriter, 40);
    }
}

typeWriter();

startBtn.addEventListener("click", () => {

    letter.classList.remove("hidden");
    gallery.classList.remove("hidden");
    finalSection.classList.remove("hidden");

    letter.classList.add("show");
    gallery.classList.add("show");
    finalSection.classList.add("show");

    letter.scrollIntoView({
        behavior: "smooth"
    });

    for (let j = 0; j < 150; j++) {
        setTimeout(sparkle, j * 30);
    }

});

confettiBtn.addEventListener("click", () => {

    confetti({
        particleCount: 200,
        spread: 120,
        origin: {
            y: 0.6
        }
    });

});

function sparkle() {

    const star = document.createElement("div");

    star.innerHTML = "✨";

    star.style.position = "fixed";
    star.style.left = Math.random() * 100 + "vw";
    star.style.top = Math.random() * 100 + "vh";
    star.style.pointerEvents = "none";
    star.style.opacity = "0.9";
    star.style.fontSize = "18px";
    star.style.transition = ".8s";

    document.body.appendChild(star);

    setTimeout(() => {
        star.style.opacity = "0";
        star.style.transform = "scale(2)";
    }, 100);

    setTimeout(() => {
        star.remove();
    }, 900);

}