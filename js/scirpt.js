const uselvl = document.querySelector(".uselvl");

function getNumber(value) {

    if (value < 20) return 0;
    if (value < 40) return 1;
    if (value < 60) return 2;
    if (value < 80) return 3;
    return 4;
}


const stages = [
    { colors: "#ffffff", number: 100 },
    { colors: "#00d0ff87", number: 80 },
    { colors: "#007bff87", number: 60 },
    { colors: "#003cffa2", number: 40 },
    { colors: "#0800ff", number: 20 },
];

function animateLvl(text = 0) {

    if (text > 100) return;

    const stageIndex = getNumber(text);
    const { colors, number } = stages[stageIndex];

    uselvl.textContent = `${text} LVL`;
    uselvl.style.color = colors;

    setTimeout(() => animateLvl(text + 1), number);
}

window.addEventListener("load", () => {
    animateLvl(0);
});

const headerImg = document.querySelector(".header__img");
const cards = document.querySelectorAll(".card");

cards.forEach(card => {
    card.addEventListener("click", () => {
        const img = card.querySelector(".card__img").src;
        headerImg.src = img;
    });
});