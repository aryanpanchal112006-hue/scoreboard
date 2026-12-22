let leftEl = document.getElementById("left-score")
let rightEl = document.getElementById("right-score")

let leftScore = 0;
let rightScore = 0;

function increase_one() {
    leftScore += 1;
    leftEl.innerText = leftScore;
}
function increase_two() {
    leftScore += 2;
    leftEl.innerText = leftScore;
}
function increase_three() {
    leftScore += 3;
    leftEl.innerText = leftScore;
}


function increase_one_r() {
    rightScore += 1;
    rightEl.innerText = rightScore;
}
function increase_two_r() {
    rightScore += 2;
    rightEl.innerText = rightScore;
}
function increase_three_r() {
    rightScore += 3;
    rightEl.innerText = rightScore;
}