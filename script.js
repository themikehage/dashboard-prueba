// Dashboard - Script de prueba
document.addEventListener('DOMContentLoaded', () => {
    console.log('Dashboard cargado');

    // Animación simple en los números
    const numbers = document.querySelectorAll('.card .number');
    numbers.forEach(num => {
        const finalValue = num.textContent;
        num.style.opacity = '0';
        num.style.transition = 'opacity 0.5s ease';

        setTimeout(() => {
            num.style.opacity = '1';
        }, 100);
    });

    // Interactividad en las barras
    const bars = document.querySelectorAll('.bar');
    bars.forEach((bar, index) => {
        bar.addEventListener('mouseenter', () => {
            bar.style.transform = 'scaleY(1.05)';
            bar.style.transformOrigin = 'bottom';
        });

        bar.addEventListener('mouseleave', () => {
            bar.style.transform = 'scaleY(1)';
        });
    });
});
