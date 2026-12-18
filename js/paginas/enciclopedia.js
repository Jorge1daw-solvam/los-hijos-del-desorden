// Enciclopedia y cronología.
(() => {
    "use strict";
    const { $, $$, el, btn, button, load, save, earn, achievements, makeImage, persons, personById, links } = window.LHDD;
    if (!$("#wiki-search"))
        return;
    const wiki = window.LHDD_WIKI;
    function renderWiki() {
        const q = $('#wiki-search').value.toLocaleLowerCase('es');
        let g = $('#wiki');
        g.replaceChildren();
        for (const [cat, title, desc] of wiki.filter(x => x.join(' ').toLocaleLowerCase('es').includes(q))) {
            const a = el('article', undefined, 'v2-panel');
            a.append(el('div', cat, 'eyebrow'), el('h3', title));
            let d = el('details');
            if (title === 'Autómatas') {
                a.id = 'automatas';
                d.open = location.hash === '#automatas';
            }
            d.append(el('summary', 'Leer entrada'), el('p', desc));
            d.addEventListener('toggle', () => {
                if (d.open)
                    earn('archive');
            });
            a.append(d);
            g.append(a);
        }
        if (!g.children.length)
            g.append(el('p', 'No se han encontrado entradas.'));
    }
    $('#wiki-search').oninput = renderWiki;
    renderWiki();
    for (const [title, desc] of window.LHDD_CRONOLOGIA) {
        const a = el('article');
        a.append(el('h3', title), el('p', desc));
        $('#timeline').append(a);
    }
    $('#timeline').prepend(el('p', 'Orden orientativo propuesto; fechas y secuencia histórica no confirmadas.', 'v2-compact'));
})();
