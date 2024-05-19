const carousel = document.querySelector('.logo-carousel');
let isAnimating = false;

function animate() {
 if (isAnimating) return;
 isAnimating = true;

 const firstLogo = carousel.querySelector('.logo-item:first-child');
 carousel.appendChild(firstLogo); // Mueve el primer logo al final

 setTimeout(() => {
    isAnimating = false;
    carousel.scrollLeft += 1; // Ajusta la velocidad de movimiento
 }, 100); // Ajusta el tiempo de animación según sea necesario
}

setInterval(animate, 300); // Ajusta el intervalo de tiempo según sea necesario
