const canvas = document.getElementById('stars');
    const ctx = canvas.getContext('2d');
    let stars = [];

    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    function createStar() {
      return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2 + 1,
        vx: 0,
        vy: Math.random() * 1 + 0.5,
        opacity: Math.random(),
      };
    }

    function initStars(count) {
      stars = [];
      for (let i = 0; i < count; i++) {
        stars.push(createStar());
      }
    }

    function drawStars() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let star of stars) {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
        ctx.fill();

        // Move star
        star.y += star.vy;

        // Recycle star
        if (star.y > canvas.height) {
          star.x = Math.random() * canvas.width;
          star.y = 0;
          star.vy = Math.random() * 1 + 0.5;
          star.radius = Math.random() * 2 + 1;
          star.opacity = Math.random();
        }
      }
    }
    const audio = document.getElementById('bgm');

    function animateStars() {
      drawStars();
      requestAnimationFrame(animateStars);
    }

    initStars(150);
    animateStars();