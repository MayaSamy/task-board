export function triggerPastelConfetti(x, y) {
  const container = document.createElement('div');
  container.style.position = 'fixed';
  container.style.left = '0';
  container.style.top = '0';
  container.style.width = '100vw';
  container.style.height = '100vh';
  container.style.pointerEvents = 'none';
  container.style.zIndex = '9999';
  document.body.appendChild(container);

  const colors = [
    '#FADADD', // Pastel Pink
    '#E6E6FA', // Lavender
    '#D3F2E4', // Soft Mint
    '#FFE4E1', // Misty Rose
    '#FFF0F5', // Lavender Blush
    '#FFFDD0', // Cream
    '#E0FFFF'  // Light Cyan
  ];

  const particleCount = 50;
  const originX = x || window.innerWidth / 2;
  const originY = y || window.innerHeight / 2;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    const size = Math.random() * 8 + 6;
    const isCircle = Math.random() > 0.4;

    particle.style.position = 'absolute';
    particle.style.left = `${originX}px`;
    particle.style.top = `${originY}px`;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    particle.style.borderRadius = isCircle ? '50%' : '3px';
    particle.style.opacity = Math.random() * 0.4 + 0.6;
    
    // Sparkle shape polygon for a subset of particles
    if (Math.random() > 0.6) {
      particle.style.clipPath = 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)';
    }

    container.appendChild(particle);

    const angle = Math.random() * Math.PI * 2;
    const speed = Math.random() * 6 + 4;
    let velocityX = Math.cos(angle) * speed;
    let velocityY = Math.sin(angle) * speed - 3; // strong initial upward boost
    let currentX = originX;
    let currentY = originY;
    let rotation = Math.random() * 360;
    let rotationSpeed = Math.random() * 12 - 6;
    let opacity = 1;

    const animate = () => {
      velocityX *= 0.97;
      velocityY += 0.22; // gravity
      currentX += velocityX;
      currentY += velocityY;
      rotation += rotationSpeed;
      opacity -= 0.012; // fade out

      particle.style.transform = `translate(${currentX - originX}px, ${currentY - originY}px) rotate(${rotation}deg)`;
      particle.style.opacity = opacity;

      if (opacity > 0) {
        requestAnimationFrame(animate);
      } else {
        particle.remove();
      }
    };

    requestAnimationFrame(animate);
  }

  // Clean up container after animations complete
  setTimeout(() => {
    container.remove();
  }, 2500);
}
