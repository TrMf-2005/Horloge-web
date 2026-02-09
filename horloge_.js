/* ================= NAVIGATION ================= */
function showView(id, btn) {
  if (!btn) return;

  document.querySelectorAll('.view').forEach(v =>
    v.classList.remove('active')
  );
  document.querySelectorAll('nav button').forEach(b =>
    b.classList.remove('active')
  );

  document.getElementById(id).classList.add('active');
  btn.classList.add('active');
}

/* horloge  active au chargement */
window.addEventListener('DOMContentLoaded', () => {
  const clockBtn = document.querySelector('nav button:nth-child(1)');
  showView('clock', clockBtn); // 'clock' est l'id de la vue horloge
});


/* ================= HORLOGE ================= */
let lastAlarmTriggered = null;

function updateClock() {
  const now = new Date();
  clockTime.textContent = now.toLocaleTimeString();
  clockDate.textContent = now.toLocaleDateString();
  checkAlarms(now);
}
setInterval(updateClock, 1000);

/* ================= ALARMES ================= */
let alarms = JSON.parse(localStorage.getItem('alarms')) || [];

function addAlarm() {
  const time = alarmInput.value;
  if (!time || alarms.includes(time)) return;

  alarms.push(time);
  localStorage.setItem('alarms', JSON.stringify(alarms));
  renderAlarms();
}

function renderAlarms() {
  alarmList.innerHTML = '';
  alarms.forEach((a, i) => {
    const div = document.createElement('div');
    div.className = 'item';
    div.innerHTML = `<span>${a}</span><button onclick="removeAlarm(${i})">✕</button>`;
    alarmList.appendChild(div);
  });
}

function removeAlarm(i) {
  alarms.splice(i, 1);
  localStorage.setItem('alarms', JSON.stringify(alarms));
  renderAlarms();
}

function checkAlarms(now) {
  const t = now.toTimeString().slice(0, 5);
  if (alarms.includes(t) && now.getSeconds() === 0 && lastAlarmTriggered !== t) {
    lastAlarmTriggered = t;
    alarmSound.play();
    alert(`⏰ Alarme : ${t}`);
  }
}

renderAlarms();

/* ================= MINUTEUR ================= */
let timerSeconds = 0;
let timerInt = null;

function startTimer() {
  if (timerInt) return;

  if (timerSeconds === 0) {
    timerSeconds = (Number(timerMin.value) * 60) + Number(timerSec.value);
  }

  timerInt = setInterval(() => {
    if (timerSeconds <= 0) {
      clearInterval(timerInt);
      timerInt = null;
      alarmSound.play();
      return;
    }
    timerSeconds--;
    updateTimerDisplay();
  }, 1000);
}

function pauseTimer() {
  clearInterval(timerInt);
  timerInt = null;
}

function updateTimerDisplay() {
  const m = String(Math.floor(timerSeconds / 60)).padStart(2, '0');
  const s = String(timerSeconds % 60).padStart(2, '0');
  timerDisplay.textContent = `${m}:${s}`;
}

/* ================= CHRONOMÈTRE ================= */
let chronoMs = 0;
let chronoInt = null;
let laps = [];

function startChrono() {
  if (chronoInt) return;

  chronoInt = setInterval(() => {
    chronoMs += 100;
    const s = Math.floor(chronoMs / 1000);
    chronoDisplay.textContent =
      `${String(Math.floor(s / 60)).padStart(2, '0')}:` +
      `${String(s % 60).padStart(2, '0')}.` +
      `${Math.floor((chronoMs % 1000) / 100)}`;
  }, 100);
}

function lapChrono() {
  if (!chronoInt) return;
  laps.push(chronoDisplay.textContent);
  renderLaps();
}

function renderLaps() {
  lapList.innerHTML = '';
  laps.forEach((lap, i) => {
    const div = document.createElement('div');
    div.className = 'item';
    div.innerHTML = `<span>Arrivée ${i + 1}</span><strong>${lap}</strong>`;
    lapList.appendChild(div);
  });
}

function resetChrono() {
  clearInterval(chronoInt);
  chronoInt = null;
  chronoMs = 0;
  laps = [];
  chronoDisplay.textContent = '00:00.0';
  lapList.innerHTML = '';
}
