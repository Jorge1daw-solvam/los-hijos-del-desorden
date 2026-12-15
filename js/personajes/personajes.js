// Tarjetas y filtros de personajes; fuente única de datos.
(() => {
    "use strict";
    const { $, $$, el, btn, button, load, save, earn, achievements, makeImage, persons, personById, links } = window.LHDD;
    // Las fichas se leen de datos/personajes.js. Para quitar la sección, borra su HTML; este script no la vuelve a crear.
    function localEl(t, c, txt) {
        let e = document.createElement(t);
        if (c)
            e.className = c;
        if (txt)
            e.textContent = txt;
        return e;
    }
    function characterCard(c) {
        const a = localEl('article', 'character' + (c.extraClass ? ' ' + c.extraClass : ''));
        Object.assign(a.dataset, { personId: c.id, aff: c.aff, city: c.city, role: c.role, personality: c.personality, specialty: c.specialty, quote: c.quote });
        const im = makeImage(c.img, c.alt || c.name);
        im.width = c.width;
        im.height = c.height;
        const info = localEl('div', 'character-info');
        info.append(localEl('div', 'role', c.profession), localEl('h3', '', c.name));
        const facts = localEl('dl', 'profile-facts');
        for (const [k, v] of [['Especialidad', c.specialty], ['Personalidad', c.personality]])
            facts.append(localEl('dt', '', k), localEl('dd', '', v));
        info.append(facts);
        if (c.summary)
            info.append(localEl('p', '', c.summary));
        if (c.history)
            info.append(localEl('p', c.summary ? 'secret' : '', c.history));
        info.append(localEl('p', 'profile-quote', '«' + c.quote + '»'));
        if (c.secret) {
            const details = localEl('details', 'v2-spoiler');
            details.append(localEl('summary', '', 'Información reservada · mostrar'), localEl('p', 'secret', c.secret));
            info.append(details);
        }
        const extra = localEl('div', 'v2-character-extra');
        extra.append(localEl('p', 'v2-compact', 'Presencia en portadas: ' + c.cover), localEl('p', 'v2-compact', 'Vínculos: ' + links().filter(l => l[0] === c.id || l[1] === c.id).map(l => personById(l[0] === c.id ? l[1] : l[0]).name).join(' · ')));
        const related = localEl('a', 'btn secondary', 'Explorar relaciones');
        related.href = 'personajes.html?personaje=' + c.id + '#v2-relations';
        extra.append(related);
        info.append(extra, localEl('button', 'btn secondary dossier', 'Abrir expediente'));
        a.append(im, info);
        return a;
    }
    // Destacados: reutilizan la identidad del catálogo, pero no se recrean si borras el HTML.
    for (const card of $$('[data-destacado]')) {
        const c = personById(card.dataset.destacado);
        if (!c) {
            card.remove();
            continue;
        }
        const im = card.querySelector('img');
        if (im) {
            im.src = c.img;
            im.alt = c.name;
            im.width = c.width;
            im.height = c.height;
        }
        const name = card.querySelector('h3');
        if (name)
            name.textContent = c.name;
        const city = card.querySelector('.spotlight-city');
        if (city)
            city.textContent = c.city === 'celesta' ? 'Celesta' : 'Nárveth';
    }
    for (const grid of $$('[data-catalogo="personajes"]'))
        for (const c of persons().filter(c => grid.dataset.ciudad === 'todas' || grid.dataset.ciudad === c.city).sort((a,b)=>(a.id===17?-1:a.id)-(b.id===17?-1:b.id)))
            grid.append(characterCard(c));
    {
        const el = localEl;
        function filters(container, groups, change) {
            const side = el('aside', 'archive-sidebar');
            side.append(el('h3', '', '⚙ Filtrar'));
            let state = {};
            for (const [key, label, values] of groups) {
                let fs = el('fieldset');
                fs.append(el('legend', '', label));
                state[key] = 'Todos';
                for (const value of ['Todos', ...values]) {
                    let l = el('label');
                    let r = el('input');
                    r.type = 'radio';
                    r.name = container.id + '-' + key;
                    r.value = value;
                    r.checked = value === 'Todos';
                    r.onchange = () => {
                        state[key] = value;
                        change(state);
                    };
                    l.append(r, document.createTextNode(value));
                    fs.append(l);
                }
                side.append(fs);
            }
            return side;
        }
        for (const grid of document.querySelectorAll('.characters')) {
            const section = grid.closest('section');
            const cards = [...grid.children];
            const layout = el('div', 'archive-layout');
            const tiles = el('div', 'portrait-grid');
            const detail = el('div', 'archive-detail');
            const empty = el('p', 'no-results', 'No hay personajes con esos filtros.');
            empty.hidden = true;
            let selected = null;
            let query = '';
            let lastState = {};
            const items = cards.map(a => {
                let name = a.querySelector('h3').textContent.trim(), info = { aff: a.dataset.aff, role: a.dataset.role };
                let b = el('button', 'portrait-tile');
                b.type = 'button';
                b.setAttribute('aria-label', 'Ver expediente de ' + name);
                let im = a.querySelector('img').cloneNode();
                im.alt = '';
                b.append(im, el('span', '', name), el('i', 'city-mark', a.dataset.city === 'celesta' ? '✧' : '⚙'));
                tiles.append(b);
                a.classList.add('featured-character');
                let meta = el('div', 'character-meta', (a.dataset.city === 'celesta' ? '✧ Celesta' : '⚙ Nárveth') + ' · ' + info.aff + ' · ' + info.role);
                a.querySelector('.character-info').prepend(meta);
                detail.append(a);
                let item = { a, b, name, city: a.dataset.city === 'celesta' ? 'Celesta' : 'Nárveth', ...info };
                b.onclick = () => choose(item);
                return item;
            });
            function choose(item) {
                selected = item;
                for (let x of items) {
                    x.a.hidden = x !== item;
                    x.b.classList.toggle('selected', x === item);
                    x.b.setAttribute('aria-pressed', String(x === item));
                }
            }
            function apply(st) {
                lastState = st;
                let visible = items.filter(x => x.name.toLocaleLowerCase('es').includes(query) && Object.keys(st).every(k => st[k] === 'Todos' || x[k] === st[k]));
                items.forEach(x => x.b.hidden = !visible.includes(x));
                empty.hidden = !!visible.length;
                if (!visible.includes(selected))
                    choose(visible[0] || null);
            }
            const side = filters(section, [...(new Set(items.map(x => x.city)).size > 1 ? [['city', 'Ciudad', [...new Set(items.map(x => x.city))]]] : []), ['aff', 'Afiliación', [...new Set(items.map(x => x.aff))]], ['role', 'Rol narrativo', ['Protagonista', 'Antagonista', 'Aliado', 'Independiente']]], apply);
            const middle = el('div', 'archive-middle');
            const search = el('input', 'v2-search');
            search.placeholder = 'Buscar personaje';
            search.setAttribute('aria-label', 'Buscar personaje');
            search.oninput = () => {
                query = search.value.toLocaleLowerCase('es').trim();
                apply(lastState);
            };
            middle.append(search, tiles, empty);
            layout.append(side, middle, detail);
            grid.replaceWith(layout);
            choose(items[0] || null);
            empty.hidden = !!items.length;
        }
    }
})();
