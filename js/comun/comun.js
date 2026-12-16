// Utilidades comunes. No contienen contenido de las páginas.
window.LHDD = (() => {
    const $ = (q, r = document) => r.querySelector(q);
    const $$ = (q, r = document) => [...r.querySelectorAll(q)];
    function el(tag, txt, cls) {
        const e = document.createElement(tag);
        if (txt !== undefined)
            e.textContent = txt;
        if (cls)
            e.className = cls;
        return e;
    }
    function button(txt, fn, cls = 'btn secondary') {
        const e = el('button', txt, cls);
        e.type = 'button';
        e.addEventListener('click', fn);
        return e;
    }
    function load(k, d) {
        try {
            return JSON.parse(localStorage.getItem('lhdd2:' + k)) ?? d;
        }
        catch {
            return d;
        }
    }
    function save(k, v) {
        try {
            localStorage.setItem('lhdd2:' + k, JSON.stringify(v));
            return true;
        }
        catch {
            return false;
        }
    }
    const achievements = { passport: ['Primer ciudadano', 50], archive: ['Cronista', 40], relations: ['Conexiones', 40], world: ['Dos alturas', 40], flight: ['Piloto del cielo', 100], pipes: ['Maestro de las calderas', 100], cipher: ['Código roto', 100], story: ['Una decisión propia', 100], reader: ['Primera lectura', 40] };
    function earn(k) {
        const p = load('progress', {});
        if (p[k])
            return;
        p[k] = true;
        save('progress', p);
        document.dispatchEvent(new Event('progreso-cambiado'));
    }
    // Cada lista controla su observador para poder descartar elementos al filtrar.
    function nearViewport(loadItem, margin = 180) {
        if (!window.IntersectionObserver)
            return { observe: loadItem, disconnect() {} };
        const observer = new IntersectionObserver(entries => {
            for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                observer.unobserve(entry.target);
                loadItem(entry.target);
            }
        }, { rootMargin: margin + 'px 0px' });
        return observer;
    }

    function makeImage(src, alt) {
        const im = el('img');
        im.src = src;
        im.alt = alt;
        im.loading = 'lazy';
        im.decoding = 'async';
        return im;
    }
    const persons = () => window.LHDD_PERSONAJES || [];
    const personById = id => persons().find(c => c.id === Number(id));
    const links = () => (window.LHDD_RELACIONES || []).filter(([a, b]) => personById(a) && personById(b));
    function updateCitizen() {
        const citizen = load('citizen', null), progress = load('progress', {});
        const xp = Object.keys(achievements).reduce((n, k) => n + (progress[k] ? achievements[k][1] : 0), 0);
        const name = $('#ed-citizen-name'), level = $('#ed-citizen-level');
        if (name)
            name.textContent = citizen?.alias || 'Ciudadano';
        if (level)
            level.textContent = 'Nivel ' + (1 + Math.floor(xp / 150));
    }
    for (const ev of ['progreso-cambiado', 'ciudadano-cambiado'])
        document.addEventListener(ev, updateCitizen);
    window.addEventListener('pageshow', updateCitizen);
    window.addEventListener('storage', updateCitizen);
    updateCitizen();
    const ambient = $('.ambient');
    if (ambient)
        for (let i = 0; i < 24; i++) {
            let p = el('i');
            p.style.left = (i * 37 % 100) + '%';
            p.style.animationDelay = -(i % 12) + 's';
            p.style.animationDuration = (9 + i % 8) + 's';
            ambient.append(p);
        }
    return { $, $$, el, btn: button, button, load, save, earn, achievements, nearViewport, makeImage, persons, personById, links };
})();
