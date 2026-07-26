const startDate = new Date(2026, 6, 18, 0, 0, 0); 

let heartInterval;

function startExperience() {
  document.getElementById('start-screen').style.display = 'none';

  const mainContent = document.getElementById('main-content');
  mainContent.classList.add('visible');

  updateTimer();
  setInterval(updateTimer, 1000);

  heartInterval = setInterval(createHeart, 300);
}

function updateTimer() {
  const now = new Date();
  let diff = now - startDate;

  if (diff < 0) {
    diff = 0;
  }

  const seconds = Math.floor((diff / 1000) % 60);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));

  document.getElementById('days').innerText = days;
  document.getElementById('hours').innerText = hours;
  document.getElementById('minutes').innerText = minutes;
  document.getElementById('seconds').innerText = seconds;
}

// Ahora genera únicamente corazones blancos 🤍
function createHeart() {
  const heart = document.createElement('div');
  heart.classList.add('falling-heart');
  
  heart.innerText = '🤍';

  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.fontSize = (Math.random() * 20 + 15) + 'px';

  const duration = Math.random() * 3 + 3;
  heart.style.animationDuration = duration + 's';

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, duration * 1000);
}