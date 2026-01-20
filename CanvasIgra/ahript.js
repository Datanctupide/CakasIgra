const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const scoreEl = document.getElementById("score");

const arrows = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"];
const arrowSymbols = {
    ArrowUp: "↑",
    ArrowDown: "↓",
    ArrowLeft: "←",
    ArrowRight: "→"
};

let currentArrow = "";
let score = 0;

function randomArrow() {
    currentArrow = arrows[Math.floor(Math.random() * arrows.length)];
};

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.font = "100px Arial";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(arrowSymbols[currentArrow], canvas.width / 2, canvas.height / 2);
};

function nextRound() {
    randomArrow();
    draw();
};

document.addEventListener("keydown", (e) => {
  if (!arrows.includes(e.key)) return;

  if (e.key === currentArrow) {
    score++;
    scoreEl.textContent = score;
  };

  nextRound();
});

nextRound();