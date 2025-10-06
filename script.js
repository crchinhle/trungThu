document.addEventListener('DOMContentLoaded', () => {
  const fireworksContainer = document.getElementById('fireworks-container');

  // 💥 Tạo 1 vụ nổ pháo hoa tại vị trí x, y
  function explodeNow(x, y, color) {
    const numSparks = 36; // số tia nổ
    for (let i = 0; i < numSparks; i++) {
      const angle = (i / numSparks) * 2 * Math.PI;
      const dx = Math.cos(angle) * (100 + Math.random() * 80);
      const dy = Math.sin(angle) * (100 + Math.random() * 80);

      const spark = document.createElement('div');
      spark.classList.add('spark-particle');
      spark.style.left = `${x}px`;
      spark.style.top = `${y}px`;
      spark.style.setProperty('--dx', `${dx}px`);
      spark.style.setProperty('--dy', `${dy}px`);
      spark.style.backgroundColor = color;
      spark.style.boxShadow = `0 0 6px 2px ${color}`;
      fireworksContainer.appendChild(spark);
      spark.addEventListener('animationend', () => spark.remove());
    }

    // 💫 Hiệu ứng phát sáng trung tâm
    const glow = document.createElement('div');
    glow.classList.add('burst-glow');
    glow.style.left = `${x - 5}px`;
    glow.style.top = `${y - 5}px`;
    fireworksContainer.appendChild(glow);
    glow.addEventListener('animationend', () => glow.remove());
  }

  // 🎆 Tạo pháo hoa ngẫu nhiên
  function randomFirework() {
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * (window.innerHeight * 0.6);
    const colors = ['#ff4444', '#ffcc00', '#00ccff', '#ff66ff', '#00ff88', '#ff9933'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    explodeNow(x, y, color);
  }

  // 🔁 Nổ tự động — 5 vụ mỗi giây nhưng lệch thời gian ngẫu nhiên
  setInterval(() => {
    for (let i = 0; i < 5; i++) {
      // Tạo độ trễ ngẫu nhiên 0–1000ms cho mỗi vụ
      const delay = Math.random() * 1000;
      setTimeout(() => {
        randomFirework();
      }, delay);
    }
  }, 1000);



  // 🖱️ Click chuột để bắn pháo hoa
  document.addEventListener('click', (e) => {
    const colors = ['#ff4444', '#ffcc00', '#00ccff', '#ff66ff', '#00ff88', '#ff9933'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    explodeNow(e.clientX, e.clientY, color);
  });
});
