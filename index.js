function getWorkSeconds() {
  const saved = localStorage.getItem('pomodoroMinutes');
  return saved ? parseInt(saved, 10) * 60 : 25 * 60;
}

let remaining = getWorkSeconds();
let intervalId = null;

function formatTime(seconds) {
  const m = String(Math.floor(seconds / 60)).padStart(2, '0');
  const s = String(seconds % 60).padStart(2, '0');
  return `${m}:${s}`;
}

function updateDisplay() {
  document.querySelector('.time').textContent = formatTime(remaining);
}

function updateClock() {
  const now = new Date();
  const h = String(now.getHours()).padStart(2, '0');
  const m = String(now.getMinutes()).padStart(2, '0');
  const s = String(now.getSeconds()).padStart(2, '0');
  document.getElementById('currentTime').textContent = `${h}:${m}:${s}`;
}

document.addEventListener('DOMContentLoaded', () => {
  updateDisplay();
  updateClock();
  setInterval(updateClock, 1000);
});

function tick() {
  if (remaining <= 0) {
    clearInterval(intervalId);
    intervalId = null;
    return;
  }
  remaining--;
  updateDisplay();
}

function startTimer() {
  if (intervalId !== null) return;
  intervalId = setInterval(tick, 1000);
}

function stopTimer() {
  clearInterval(intervalId);
  intervalId = null;
}

function resetTimer() {
  stopTimer();
  remaining = getWorkSeconds();
  updateDisplay();
}
