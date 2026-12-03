const boton = document.getElementById('boton');
const carta = document.getElementById('carta');

boton.addEventListener('click', function() {
    carta.classList.remove('oculto');
    boton.style.display = 'none';

    const fin = Date.now() + 2000;
    const colores = ['#ff6b81', '#feca57', '#48dbfb', '#ff9ff3', '#1dd1a1'];

    (function lanzar() {
        confetti({
            particleCount: 5,
            angle: 60,
            spread: 55,
            origin: { x: 0, y: 0.7 },
            colors: colores
        });
        confetti({
            particleCount: 5,
            angle: 120,
            spread: 55,
            origin: { x: 1, y: 0.7 },
            colors: colores
        });

        if (Date.now() < fin) {
            requestAnimationFrame(lanzar);
        }
    }());
});
