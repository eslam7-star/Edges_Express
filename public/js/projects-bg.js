document.addEventListener("DOMContentLoaded", function() {
  const canvas = document.getElementById('projects-bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w = canvas.width = window.innerWidth;
  let h = canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });

  const points = [];
  const POINTS = 30;
  for (let i = 0; i < POINTS; i++) {
    points.push({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.7,
      vy: (Math.random() - 0.5) * 0.7
    });
  }

  function draw() {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < POINTS; i++) {
      for (let j = i + 1; j < POINTS; j++) {
        const dx = points[i].x - points[j].x;
        const dy = points[i].y - points[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          ctx.strokeStyle = 'rgba(10,58,90,0.15)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(points[i].x, points[i].y);
          ctx.lineTo(points[j].x, points[j].y);
          ctx.stroke();
        }
      }
    }
    for (let i = 0; i < POINTS; i++) {
      ctx.beginPath();
      ctx.arc(points[i].x, points[i].y, 4, 0, Math.PI * 2);
      ctx.fillStyle = '#0a3a5a';
      ctx.fill();
      points[i].x += points[i].vx;
      points[i].y += points[i].vy;
      if (points[i].x < 0 || points[i].x > w) points[i].vx *= -1;
      if (points[i].y < 0 || points[i].y > h) points[i].vy *= -1;
    }
    requestAnimationFrame(draw);
  }
  draw();
});
