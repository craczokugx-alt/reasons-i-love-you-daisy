// Floating hearts animation
const heartsContainer = document.querySelector('.hearts');

function createHeart() {
  const heart = document.createElement('div');
  heart.className = 'heart';
  heart.textContent = '💖';
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.animationDuration = (6 + Math.random() * 4) + 's';
  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 10000);
}

setInterval(createHeart, 500);

// Sequential reveal of reasons (faster)
const items = document.querySelectorAll('#reasons-list li');

items.forEach((item, index) => {
  setTimeout(() => {
    item.classList.add('visible');
  }, index * 500); // 500ms delay between each item
});
