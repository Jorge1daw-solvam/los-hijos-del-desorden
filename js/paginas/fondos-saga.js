// Carrusel de la sección La saga.
(() => {
    const hero = document.querySelector('#view-neutral .hero');
    if (!hero)
        return;
    const slides = [...hero.querySelectorAll('.saga-slide')];
    let index = 0, paused = matchMedia('(prefers-reduced-motion: reduce)').matches, timer;
    const controls = document.createElement('div');
    controls.className = 'saga-controls';
    controls.setAttribute('aria-label', 'Fondos de la saga');
    const names = ['El camino de la rebelión', 'El observatorio olvidado', 'Los secretos del tiempo', 'La travesía de la tormenta'];
    const dots = slides.map((slide, i) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.setAttribute('aria-label', 'Mostrar ' + names[i]);
        b.onclick = () => {
            show(i);
            restart();
        };
        controls.append(b);
        return b;
    });
    const pause = document.createElement('button');
    pause.type = 'button';
    pause.className = 'saga-pause';
    controls.append(pause);
    hero.append(controls);
    function show(i) {
        index = i;
        slides.forEach((s, j) => s.classList.toggle('is-current', i === j));
        dots.forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)));
    }
    function restart() {
        clearInterval(timer);
        pause.textContent = paused ? '▶' : 'II';
        pause.setAttribute('aria-label', paused ? 'Reanudar fondos' : 'Pausar fondos');
        if (!paused && document.querySelector('#view-neutral').classList.contains('active') && !hero.hidden && !document.hidden)
            timer = setInterval(() => show((index + 1) % slides.length), 7000);
    }
    pause.onclick = () => {
        paused = !paused;
        restart();
    };
    new MutationObserver(restart).observe(document.querySelector('#view-neutral'), { attributes: true, attributeFilter: ['class'] });
    document.addEventListener('visibilitychange', restart);
    document.addEventListener('v4route', restart);
    show(0);
    restart();
})();
