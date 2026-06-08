document.addEventListener('DOMContentLoaded', () => {
  const saved = localStorage.getItem('pomodoroMinutes');
  if (saved) {
    document.getElementById('timer-input').value = saved;
  }
});

function saveSetting() {
  let minutes = parseInt(document.getElementById('timer-input').value, 10);
  if (isNaN(minutes) || minutes < 1) minutes = 1;
  if (minutes > 60) minutes = 60;
  localStorage.setItem('pomodoroMinutes', minutes);
  location.href = 'index.html';
}
