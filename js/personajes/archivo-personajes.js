// Catálogo exclusivo de personajes.html. Edita datos/personajes.js para cambiar fichas.
(() => {
    'use strict';
    const { el, persons, makeImage } = window.LHDD;
    const grid = document.getElementById('ap-grid');
    if (!grid) return;
    const search = document.getElementById('ap-search');
    const role = document.getElementById('ap-role');
    const aff = document.getElementById('ap-aff');
    const featured = document.getElementById('ap-protagonists');
    const cityButtons = [...document.querySelectorAll('.ap-city-filter [data-city]')];
    const copy = document.getElementById('ap-featured-copy')?.content;
    const wanted = new URLSearchParams(location.search).get("ciudad");
    let city = wanted === "narveth" ? "hollin" : (["celesta","hollin"].includes(wanted) ? wanted : "todas");
    const labelCity = c => c.city === 'celesta' ? 'Celesta' : 'Nárveth';
    const norm = value => String(value || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    for (const [select, key] of [[role, 'role'], [aff, 'aff']]) {
        for (const value of [...new Set(persons().map(c => c[key]))]) {
            const o = el('option', value); o.value = value; select.append(o);
        }
    }
    function card(c) {
        const article = el('article', undefined, 'ap-card');
        article.dataset.city = c.city;
        const button = el('button', undefined, 'ap-card-button');
        button.type = 'button'; button.dataset.v4Person = c.id;
        button.setAttribute('aria-label', 'Abrir expediente de ' + c.name);
        const art = el('div', undefined, 'ap-art');
        const image = makeImage(c.img, c.name);
        image.width = c.width; image.height = c.height;
        art.append(image, el('span', 'N.º ' + String(c.id + 1).padStart(2, '0'), 'ap-number'), el('span', (c.city === 'celesta' ? '✧ ' : '⚙ ') + labelCity(c), 'ap-city-mark'));
        const info = el('div', undefined, 'ap-card-info');
        info.append(el('div', c.role, 'ap-role'), el('h2', c.name), el('p', c.profession, 'ap-profession'));
        const special = copy?.querySelector('[data-id="' + c.id + '"]')?.textContent;
        if (special) button.title = special;
        const foot = el('div', undefined, 'ap-card-foot');
        foot.append(el('span', c.aff), el('span', 'Expediente', 'ap-open'));
        info.append(foot); button.append(art, info); article.append(button);
        return article;
    }
    function render() {
        const query = norm(search.value.trim());
        const visible = persons().slice().sort((a,b)=>(a.id===17?-1:a.id===0?-2:a.id)-(b.id===17?-1:b.id===0?-2:b.id)).filter(c => (city === 'todas' || city === c.city) && (!role.value || c.role === role.value) && (!aff.value || c.aff === aff.value) && norm([c.name,c.profession,c.specialty,c.aff,c.role,labelCity(c)].join(' ')).includes(query));
        grid.replaceChildren(...visible.map(card));
        document.getElementById('ap-count').textContent = `${visible.length} de ${persons().length} expedientes`;
        document.getElementById('ap-empty').hidden = !!visible.length;
        featured.setAttribute('aria-pressed', String(role.value === 'Protagonista'));
        cityButtons.forEach(b => b.setAttribute('aria-pressed', String(city === b.dataset.city)));
    }
    cityButtons.forEach(b => b.addEventListener('click', () => { city = b.dataset.city; render(); }));
    search.addEventListener('input', render); role.addEventListener('change', render); aff.addEventListener('change', render);
    featured.addEventListener('click', () => { role.value = role.value === 'Protagonista' ? '' : 'Protagonista'; render(); });
    document.getElementById('ap-reset').addEventListener('click', () => { city = 'todas'; search.value = role.value = aff.value = ''; render(); });
    render();
})();
