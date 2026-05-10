const WORK_MINUTES = 25;
const BREAK_MINUTES = 5;
const CIRCLE_CIRCUMFERENCE = 2 * Math.PI * 105; // ~659.7

const timerEl = document.getElementById('timer');
const modeEl = document.getElementById('modeText');
const modeIconEl = document.getElementById('modeIcon');
const startBtn = document.getElementById('startBtn');
const resetBtn = document.getElementById('resetBtn');
const countEl = document.getElementById('count');
const progressCircle = document.getElementById('progressCircle');
const catAvatar = document.getElementById('catAvatar');

let totalSeconds = WORK_MINUTES * 60;
let maxSeconds = WORK_MINUTES * 60;
let intervalId = null;
let isRunning = false;
let isBreak = false;
let completedCount = 0;

function formatTime(seconds) {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

function updateDisplay() {
  timerEl.textContent = formatTime(totalSeconds);
  document.title = `${formatTime(totalSeconds)} - ${isBreak ? '饭团休息中' : '饭团专注中'}`;

  const progress = totalSeconds / maxSeconds;
  const offset = CIRCLE_CIRCUMFERENCE * (1 - progress);
  progressCircle.style.strokeDasharray = `${CIRCLE_CIRCUMFERENCE} ${CIRCLE_CIRCUMFERENCE}`;
  progressCircle.style.strokeDashoffset = offset;
}

function setCatMood() {
  if (isBreak) {
    modeIconEl.textContent = '☕';
    catAvatar.classList.add('bounce');
    catAvatar.classList.add('sleep');
    setTimeout(() => catAvatar.classList.remove('bounce'), 400);
  } else {
    modeIconEl.textContent = '💼';
    catAvatar.classList.remove('sleep');
  }
}

function switchMode() {
  isBreak = !isBreak;
  if (isBreak) {
    totalSeconds = BREAK_MINUTES * 60;
    maxSeconds = BREAK_MINUTES * 60;
    modeEl.textContent = '休息时间';
    document.body.classList.add('break-mode');
    completedCount++;
    countEl.textContent = completedCount;
  } else {
    totalSeconds = WORK_MINUTES * 60;
    maxSeconds = WORK_MINUTES * 60;
    modeEl.textContent = '专注时间';
    document.body.classList.remove('break-mode');
  }
  setCatMood();
  updateDisplay();
  notify();
}

function notify() {
  const message = isBreak ? '专注结束，饭团该休息啦！' : '休息结束，饭团开始专注！';
  if (Notification.permission === 'granted') {
    new Notification('饭团番茄钟', { body: message });
  }
  playBeep();
}

function playBeep() {
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.frequency.value = 880;
  gain.gain.setValueAtTime(0.25, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
  osc.start();
  osc.stop(ctx.currentTime + 0.5);
}

function tick() {
  totalSeconds--;
  updateDisplay();
  if (totalSeconds <= 0) {
    clearInterval(intervalId);
    intervalId = null;
    isRunning = false;
    startBtn.textContent = '开始';
    switchMode();
  }
}

function toggleStart() {
  if (isRunning) {
    clearInterval(intervalId);
    intervalId = null;
    isRunning = false;
    startBtn.textContent = '继续';
    catAvatar.classList.add('sleep');
  } else {
    isRunning = true;
    startBtn.textContent = '暂停';
    catAvatar.classList.remove('sleep');
    intervalId = setInterval(tick, 1000);
  }
}

function reset() {
  clearInterval(intervalId);
  intervalId = null;
  isRunning = false;
  isBreak = false;
  totalSeconds = WORK_MINUTES * 60;
  maxSeconds = WORK_MINUTES * 60;
  modeEl.textContent = '专注时间';
  modeIconEl.textContent = '💼';
  document.body.classList.remove('break-mode');
  startBtn.textContent = '开始';
  catAvatar.classList.remove('sleep');
  updateDisplay();
}

startBtn.addEventListener('click', toggleStart);
resetBtn.addEventListener('click', reset);

if (Notification.permission === 'default') {
  Notification.requestPermission();
}

updateDisplay();
