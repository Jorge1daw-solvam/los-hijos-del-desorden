// Pasaporte, logros y favoritos.
(() => {
    "use strict";
    const { $, $$, el, btn, button, load, save, earn, achievements, makeImage, persons, personById, links } = window.LHDD;
    if (!$("#citizen-form"))
        return;
    let progress = load("progress", {}), citizen = load("citizen", null);
    function renderCitizen() {
        const xp = Object.keys(achievements).reduce((n, k) => n + (progress[k] ? achievements[k][1] : 0), 0), panel = $('#citizen-status');
        if (!panel)
            return;
        panel.replaceChildren(el('h3', citizen ? citizen.alias : 'Pasaporte sin emitir'), el('p', citizen ? `${citizen.city} · ${citizen.job} · Rango ${1 + Math.floor(xp / 150)}` : 'Completa el formulario para crear tu identidad.'), el('p', `${xp} XP · ${Object.keys(achievements).filter(k => progress[k]).length}/${Object.keys(achievements).length} logros`));
        const bar = el('progress');
        bar.className = 'v2-progress';
        bar.max = 150;
        bar.value = xp % 150;
        bar.setAttribute('aria-label', 'Experiencia hasta siguiente rango');
        panel.append(bar);
        const grid = $('#achievements');
        grid.replaceChildren();
        for (const [k, [name, value]] of Object.entries(achievements)) {
            let a = el('article', undefined, 'v2-panel' + (progress[k] ? '' : ' v2-locked'));
            a.append(el('h3', (progress[k] ? '✦ ' : '◇ ') + name), el('p', `${value} XP · ${progress[k] ? 'Conseguido' : 'Pendiente'}`));
            grid.append(a);
        }
    }
    $('#citizen-form').onsubmit = e => {
        e.preventDefault();
        const alias = $('#citizen-name').value.trim();
        if (!alias)
            return;
        citizen = { alias, city: $('#citizen-city').value, job: $('#citizen-job').value };
        save('citizen', citizen);
        earn('passport');
        document.dispatchEvent(new Event('ciudadano-cambiado'));
        renderCitizen();
    };
    if (citizen) {
        $('#citizen-name').value = citizen.alias;
        $('#citizen-city').value = citizen.city;
        $('#citizen-job').value = citizen.job;
    }
    renderCitizen();
    document.addEventListener("progreso-cambiado", () => {
        progress = load("progress", {});
        renderCitizen();
    });
})();
