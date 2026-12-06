import { formatTime, remainingAt } from './time.js';
const $ = id => document.getElementById(id);
let duration = 3600000, remaining = duration, running = false, deadline = 0, finished = false, audio;
const circumference = 2 * Math.PI * 170;
function unlockAudio() { try { audio ||= new (window.AudioContext || window.webkitAudioContext)(); audio.resume().catch(() => {}); } catch {} }
function alarm() {
  if (!audio) return;
  for (let i = 0; i < 3; i++) {
    const oscillator = audio.createOscillator(), gain = audio.createGain(), t = audio.currentTime + i * .65;
    oscillator.frequency.value = 660; gain.gain.setValueAtTime(0, t); gain.gain.linearRampToValueAtTime(.2, t + .025); gain.gain.exponentialRampToValueAtTime(.001, t + .45);
    oscillator.connect(gain); gain.connect(audio.destination); oscillator.start(t); oscillator.stop(t + .5);
  }
}
function current() { return running ? remainingAt(deadline, Date.now()) : remaining; }
function render() {
  const value = current();
  $('time-display').textContent = formatTime(value);
  $('time-display').setAttribute('aria-label', `${formatTime(value)}. Set timer duration`);
  $('ring').style.strokeDashoffset = circumference * (1 - value / duration);
  document.querySelector('.timer-card').classList.toggle('finished', finished);
  document.title = running || finished ? `${formatTime(value)} · Deep Timer` : 'Deep Timer';
}
function tick() { if (running && current() <= 0) { remaining = 0; running = false; finished = true; $('announcement').textContent = 'Time’s up! Your timer has finished.'; alarm(); } render(); }
function reset() { running = false; remaining = duration; finished = false; $('announcement').textContent = ''; render(); }
function toggle() {
  unlockAudio(); tick();
  if (running) { remaining = current(); running = false; }
  else { if (finished) reset(); deadline = Date.now() + remaining; running = true; }
  render();
}
function setDuration(ms) { duration = ms; reset(); document.querySelectorAll('[data-minutes]').forEach(b => b.classList.toggle('selected', Number(b.dataset.minutes) * 60000 === ms)); toggle(); }
function editDuration() { $('hours').value = Math.floor(duration / 3600000); $('minutes').value = Math.floor(duration / 60000) % 60; $('seconds').value = duration / 1000 % 60; $('duration-error').textContent = ''; $('duration-dialog').showModal(); $('minutes').focus(); $('minutes').select(); }
document.querySelectorAll('[data-minutes]').forEach(button => button.onclick = () => setDuration(Number(button.dataset.minutes) * 60000));
$('time-display').onclick = editDuration; $('custom-button').onclick = editDuration; $('cancel-button').onclick = () => $('duration-dialog').close();
$('duration-form').onsubmit = event => { event.preventDefault(); const ms = (Number($('hours').value) * 3600 + Number($('minutes').value) * 60 + Number($('seconds').value)) * 1000; if (!Number.isInteger(ms / 1000) || ms <= 0) { $('duration-error').textContent = 'Set a duration of at least one second.'; return; } setDuration(ms); $('duration-dialog').close(); };
document.addEventListener('keydown', event => { if ($('duration-dialog').open || /INPUT|BUTTON|TEXTAREA|SELECT|A/.test(event.target.tagName) || event.metaKey || event.ctrlKey || event.altKey) return; if (event.code === 'Space') { event.preventDefault(); toggle(); } else if (event.key.toLowerCase() === 'r') reset(); });
document.addEventListener('visibilitychange', tick);
setInterval(tick, 100); render();
