const sentences = [
  "The quick brown fox jumps over the lazy dog.",
  "Typing fast is fun but accuracy matters more.",
  "JavaScript makes websites come alive.",
  "Practice makes perfect in everything you do.",
  "Coding is like solving puzzles with logic."
  
];

let startTime, endTime;
let currentSentence = "";

const quote = document.getElementById("quote");
const typedText = document.getElementById("typedText");
const startBtn = document.getElementById("startBtn");
const results = document.getElementById("results");

startBtn.addEventListener("click", startTest);

function startTest() {
  // pick a random sentence
  currentSentence = sentences[Math.floor(Math.random() * sentences.length)];
  quote.textContent = currentSentence;
  
  // reset
  typedText.value = "";
  typedText.disabled = false;
  typedText.focus();
  results.textContent = "";
  
  startTime = new Date().getTime();
}

// check input as user types
typedText.addEventListener("input", () => {
  let typed = typedText.value;

  if (typed === currentSentence) {
    endTime = new Date().getTime();
    calculateResults();
  }
});

function calculateResults() {
  let totalTime = (endTime - startTime) / 1000; // in sec
  let words = currentSentence.split(" ").length;
  let speed = Math.round((words / totalTime) * 60);

  // accuracy check
  let typed = typedText.value;
  let correctChars = 0;
  for (let i = 0; i < typed.length; i++) {
    if (typed[i] === currentSentence[i]) correctChars++;
  }
  let accuracy = Math.round((correctChars / currentSentence.length) * 100);

  results.innerHTML = `
    ⏱️ Time: ${totalTime.toFixed(2)}s <br>
    ⚡ Speed: ${speed} WPM <br>
    🎯 Accuracy: ${accuracy}%
  `;

  typedText.disabled = true;
}
