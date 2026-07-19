const card = document.getElementById('tilt-card');

if (card) {
    window.addEventListener('mousemove', (event) => {
        const x = (event.clientX / window.innerWidth) * 100;
        const y = (event.clientY / window.innerHeight) * 100;

        document.documentElement.style.setProperty('--pointer-x', `${x}%`);
        document.documentElement.style.setProperty('--pointer-y', `${y}%`);

        card.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(147, 197, 253, 0.20), rgba(8, 15, 35, 0.58) 48%)`;
    });

    window.addEventListener('mouseleave', () => {
        document.documentElement.style.setProperty('--pointer-x', '50%');
        document.documentElement.style.setProperty('--pointer-y', '50%');
        card.style.background = 'rgba(8, 15, 35, 0.55)';
    });
}
