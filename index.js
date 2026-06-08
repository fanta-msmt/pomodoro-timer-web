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

document.addEventListener('DOMContentLoaded', updateDisplay);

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
