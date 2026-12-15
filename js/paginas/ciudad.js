// Fondos a pantalla completa, ambiente y boletín local. Solo se carga en cada ciudad.
(() => {
    "use strict";
    const { $, $$, el, btn, button, load, save, earn, achievements, makeImage, persons, personById, links } = window.LHDD;
    const mode = document.body.dataset.mode, hero = $('.full-city-hero');
    if (!hero)
        return;
    const issues = window.LHDD_EDICIONES, slides = $$('.city-full-slide', hero), dots = $$('.city-full-dot', hero);
    let index = 0, timer = 0, paused = matchMedia('(prefers-reduced-motion: reduce)').matches;
    function show(i) {
        if (!slides.length)
            return;
        index = (i + slides.length) % slides.length;
        slides.forEach((s, j) => s.classList.toggle('is-current', j === index));
        dots.forEach((b, j) => b.setAttribute('aria-pressed', String(index === j)));
    }
    function restart() {
        clearInterval(timer);
        const b = $('[data-city-action="pause"]', hero);
        if (b) {
            b.textContent = paused ? '▶' : 'II';
            b.setAttribute('aria-label', paused ? 'Reanudar fondos' : 'Pausar fondos');
        }
        if (!paused && !document.hidden)
            timer = setInterval(() => show(index + 1), 6500);
    }
    const prev = $('[data-city-action="prev"]', hero), next = $('[data-city-action="next"]', hero), pause = $('[data-city-action="pause"]', hero);
    if (prev)
        prev.onclick = () => {
            show(index - 1);
            restart();
        };
    if (next)
        next.onclick = () => {
            show(index + 1);
            restart();
        };
    if (pause)
        pause.onclick = () => {
            paused = !paused;
            restart();
        };
    dots.forEach((b, i) => b.onclick = () => {
        show(i);
        restart();
    });
    const h = new Date().getHours();
    show(h < 6 || h >= 20 ? 3 : h < 11 ? 0 : h < 16 ? 1 : 2);
    restart();
    document.addEventListener('visibilitychange', restart);
    let effects = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    try {
        effects = JSON.parse(localStorage.getItem('lhdd-v4-effects')) ?? !matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    catch { }
    function setEffects() {
        document.body.classList.toggle('v4-effects-off', !effects);
        $$('.v4-effects').forEach(b => {
            b.textContent = effects ? 'Ambiente activado' : 'Ambiente desactivado';
            b.setAttribute('aria-pressed', String(effects));
        });
    }
    $$('.v4-effects').forEach(b => b.onclick = () => {
        effects = !effects;
        try {
            localStorage.setItem('lhdd-v4-effects', JSON.stringify(effects));
        }
        catch { }
        setEffects();
    });
    setEffects();
    function clock() {
        const d = new Date(), h = d.getHours(), shift = h < 6 ? 'Madrugada' : h < 12 ? 'Mañana' : h < 19 ? 'Tarde' : 'Noche';
        document.body.dataset.cityShift = shift;
        const time = d.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
        const c = mode === 'celesta', a = issues[Math.floor(h / 8)][mode];
        for (const [sel, text] of [[`[data-clock="${mode}"]`, time + ' · ' + shift + ' · ' + (c ? 'Tráfico aéreo' : 'Turno de calderas')], [`[data-dispatch="${mode}"]`, a[0]], [`[data-dispatch-text="${mode}"]`, a[1]]]) {
            const n = $(sel);
            if (n)
                n.textContent = text;
        }
    }
    clock();
    setInterval(() => {
        if (!document.hidden)
            clock();
    }, 60000);
    document.addEventListener('visibilitychange', clock);
})();
