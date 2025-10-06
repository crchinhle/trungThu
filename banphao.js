document.addEventListener("DOMContentLoaded", () => {
  const sky = document.getElementById("sky");
  const colors = ["#ff2b3a", "#00ff99", "#00ccff", "#ffff66", "#ff99ff", "#ff6600"];

  function rand(min, max) {
    return Math.random() * (max - min) + min;
  }

  /** Tạo một hạt pháo bay lên */
  function createFirework() {
    const color = colors[Math.floor(Math.random() * colors.length)];
    const x = rand(10, 90); // vị trí ngang
    const y = 0;
    const spark = document.createElement("div");
    spark.className = "spark";
    spark.style.left = `${x}vw`;
    spark.style.bottom = `${y}px`;
    spark.style.background = color;
    spark.style.boxShadow = `0 0 8px ${color}`;
    const duration = rand(1.6, 2.8);
    spark.style.animationDuration = `${duration}s`;
    sky.appendChild(spark);

    // tạo tia lửa đuôi khi bay lên
    const trailTimer = setInterval(() => {
      createTrail(spark, color);
    }, 50);

    // Khi hạt bay xong thì nổ
    setTimeout(() => {
      clearInterval(trailTimer);
      const rect = spark.getBoundingClientRect();
      spark.remove();
      createExplosion(x, rect.top / window.innerHeight * 100, color);
    }, duration * 1000);
  }

  /** Tạo tia sáng đuôi */
  function createTrail(spark, color) {
    if (!spark.parentNode) return;
    const rect = spark.getBoundingClientRect();
    const t = document.createElement("div");
    t.className = "trail";
    t.style.left = `${rect.left + rand(-2, 2)}px`;
    t.style.top = `${rect.top + 5 + rand(-2, 2)}px`;
    t.style.background = color;
    t.style.boxShadow = `0 0 6px ${color}`;
    sky.appendChild(t);
    setTimeout(() => t.remove(), 600);
  }

  /** Tạo vụ nổ */
  function createExplosion(xvw, yvh, color) {
    const count = 60;
    for (let i = 0; i < count; i++) {
      const p = document.createElement("div");
      p.className = "particle";
      p.style.left = `${xvw}vw`;
      p.style.top = `${yvh}vh`;
      const angle = (Math.PI * 2 * i) / count;
      const dist = rand(100, 220);
      const dx = Math.cos(angle) * dist;
      const dy = Math.sin(angle) * dist;
      p.style.setProperty("--move", `translate(${dx}px, ${dy}px)`);
      p.style.background = color;
      p.style.boxShadow = `0 0 8px ${color}`;
      sky.appendChild(p);
      setTimeout(() => p.remove(), 1600);
    }
  }

  // Liên tục tạo pháo hoa
  setInterval(createFirework, 600);
});
