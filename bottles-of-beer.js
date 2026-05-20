const output = document.getElementById("output");
const startButton = document.getElementById("start");
const stopButton = document.getElementById("stop");
const resetButton = document.getElementById("reset");

let interval = null;
let numberOfBottles = 99;

startButton.addEventListener("click", () => {
  startButton.style.display = "none";
  stopButton.style.display = "inline-block";

  const interval = setInterval(() => {
    if (numberOfBottles <= 0) {
      clearInterval(interval);
      return;
    }

    let bottleWord = numberOfBottles === 1 ? "bottle" : "bottles";
    output.innerHTML += `${numberOfBottles} ${bottleWord} of beer on the wall.<br>`;
    output.innerHTML += `Take one down, pass it around,<br>`;
    numberOfBottles--;
    let nextWord = numberOfBottles === 1 ? "bottle" : "bottles";
    output.innerHTML += `${numberOfBottles} ${nextWord} of beer on the wall.<br><br>`;
  }, 500); // one verse every 500ms

  stopButton.addEventListener("click", () => {
    clearInterval(interval);
    startButton.style.display = "inline-block";
    stopButton.style.display = "none";
  });

  resetButton.addEventListener("click", () => {
    clearInterval(interval);
    numberOfBottles = 99;
    output.innerHTML = "";
    startButton.style.display = "inline-block";
    stopButton.style.display = "none";
  });
});
