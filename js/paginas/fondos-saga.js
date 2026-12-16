// Carrusel de la sección La saga.
(() => {
    const hero = document.querySelector('#view-neutral .hero');
    if (!hero)
        return;
    LHDD.nearViewport(section => section.classList.add('loaded')).observe(document.querySelector('#news'));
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
    let requested = 0;
    async function show(i) {
        requested = i;
        const slide = slides[i];
        if (slide.dataset.src) {
            const image = new Image();
            image.src = slide.dataset.src;
            try {
                await image.decode();
            } catch {
                return; // Mantener el fondo actual si el siguiente no se puede cargar.
            }
            slide.style.backgroundImage = 'url("' + image.src + '")';
            delete slide.dataset.src;
            if (requested !== i) return;
        }
        index = i;
        slides.forEach((s, j) => s.classList.toggle('is-current', i === j));
        dots.forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)));
    }
    let visible = true;
    if (window.IntersectionObserver) {
        new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            restart();
        }).observe(hero);
    }
    function restart() {
        clearInterval(timer);
        pause.textContent = paused ? '▶' : 'II';
        pause.setAttribute('aria-label', paused ? 'Reanudar fondos' : 'Pausar fondos');
        if (visible && !paused && document.querySelector('#view-neutral').classList.contains('active') && !hero.hidden && !document.hidden)
            timer = setInterval(() => show((index + 1) % slides.length), 7000);
    }
    pause.onclick = () => {
        paused = !paused;
        restart();
    };
    new MutationObserver(restart).observe(document.querySelector('#view-neutral'), { attributes: true, attributeFilter: ['class'] });
    document.addEventListener('visibilitychange', restart);
    document.addEventListener('v4route', restart);
    LHDD.nearViewport(() => show(0)).observe(hero);
    restart();
})();
