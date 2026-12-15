// Mapa de relaciones narrativas, con identificadores de personaje permanentes.
(() => {
    "use strict";
    const { $, $$, el, btn, button, load, save, earn, achievements, makeImage, persons, personById, links } = window.LHDD;
    const names = $('#relation-names');
    if (!names)
        return;
    function portrait(c) {
        let im = el('img');
        im.src = c.img;
        im.alt = c.name;
        im.loading = 'lazy';
        return im;
    }
    function selectPerson(i, reward = true) {
        const c = personById(i);
        if (!c)
            return;
        $$('button', names).forEach((b, j) => b.setAttribute('aria-pressed', String(i === Number(b.dataset.personId))));
        const p = $('#relation-detail');
        p.replaceChildren();
        let im = portrait(c);
        im.className = 'v2-portrait';
        p.append(im, el('h3', c.name), el('p', `${c.city === 'celesta' ? 'Celesta' : 'Nárveth'} · ${c.role} · ${c.aff}`), el('p', c.specialty), el('h3', 'Conexiones'));
        links().filter(x => x[0] === i || x[1] === i).forEach(([a, b, reason]) => {
            const j = a === i ? b : a, other = personById(j);
            let btn = button('', () => selectPerson(j), 'v2-related');
            btn.append(portrait(other), el('span', `${other.name} — ${reason}`));
            p.append(btn);
        });
        if (reward)
            earn('relations');
    }
    persons().forEach((c) => {
        const b = button('', () => selectPerson(c.id), '');
        b.append(portrait(c), el('span', c.name));
        b.dataset.personId = c.id;
        names.append(b);
    });
    selectPerson(personById(new URLSearchParams(location.search).get('personaje'))?.id ?? persons()[0]?.id, false);
})();
