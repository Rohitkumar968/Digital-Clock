const modeBtn = document.getElementById("modeBtn");
const hh = document.getElementById("hh");
const mm = document.getElementById("mm");
const ss = document.getElementById("ss");
const ampm = document.getElementById("ampm");
const dateEl = document.getElementById("date");
const zoneLabel = document.getElementById("zoneLabel");
const copyright = document.getElementById("copyright");
const greeting = document.getElementById("greeting");

modeBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");
  modeBtn.textContent = document.body.classList.contains("light")
    ? "Toggle Dark Theme"
    : "Toggle Light Theme";
});

function pad(n) {
  return n < 10 ? "0" + n : n;
}

function updateClock() {
  const now = new Date();
  let hours = now.getHours();
  const minutes = pad(now.getMinutes());
  const seconds = pad(now.getSeconds());
  const period = hours >= 12 ? "PM" : "AM";

let greetText = "";

if (now.getHours() < 12) {
  greetText = "Good Morning ☀️";
} else if (now.getHours() < 18) {
  greetText = "Good Afternoon 🌤️";
} else {
  greetText = "Good Evening 🌙";
}

greeting.textContent = greetText;

    hours = hours % 12 || 12; // Convert to 12-hour format
  hh.textContent = pad(hours);
  mm.textContent = minutes;
  ss.textContent = seconds;
  ampm.textContent = period;
  dateEl.textContent = now.toDateString();
  zoneLabel.textContent = "LOCAL TIME";

}

copyright.textContent = `© ${new Date().getFullYear()} Rohit Kumar. All rights reserved.`;

updateClock();
setInterval(updateClock, 1000);
