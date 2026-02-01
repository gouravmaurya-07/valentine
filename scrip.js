const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");
const area = document.getElementById("area");
const question = document.getElementById("question");
const sound = document.getElementById("yesSound");

// MOVE NO BUTTON when mouse comes near
document.addEventListener("mousemove", (e) => {
    const rect = noBtn.getBoundingClientRect();
    const distance = Math.hypot(
        e.clientX - (rect.left + rect.width / 2),
        e.clientY - (rect.top + rect.height / 2)
    );

    if (distance < 80) {
        moveNo();
    }
});

// For mobile touch
noBtn.addEventListener("touchstart", moveNo);

function moveNo() {
    const areaRect = area.getBoundingClientRect();
    const maxX = areaRect.width - noBtn.offsetWidth;
    const maxY = areaRect.height - noBtn.offsetHeight;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
}

// YES button click
yesBtn.addEventListener("click", () => {
    sound.play(); // works because user clicked
    question.innerHTML = "Yayyyy!! ❤️ See you on Valentine’s Day 😍";
    area.style.display = "none";
});
