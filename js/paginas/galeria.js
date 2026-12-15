// Galería, filtros y buscador.
(() => {
    "use strict";
    const { $, $$, el, btn, button, load, save, earn, achievements, makeImage, persons, personById, links } = window.LHDD;
    if (!$("#v4-gallery-grid"))
        return;
    const openImage = window.LHDD.openImage;
    function renderGallery() {
        const filter = $('#v4-gallery-filter').value, q = $('#v4-gallery-search').value.toLocaleLowerCase('es');
        const items = window.LHDD_GALLERY.map(item => {
            if ('personId' in item) {
                const c = personById(item.personId);
                if (!c)
                    return null;
                return { ...item, title: c.name + (item.view === 'body' ? ' · cuerpo entero' : ''), src: item.view === 'body' ? c.fullBody : c.img };
            }
            if ('productId' in item) {
                const p = window.LHDD_PRODUCTOS.find(p => p.id === item.productId);
                if (!p)
                    return null;
                return { ...item, title: (item.conceptual ? 'Vista de producto conceptual: ' : '') + p.name + (item.view === 'alternate' ? ' · frontal' : ''), src: item.view === 'alternate' ? p.alternate : p.img };
            }
            return item;
        }).filter(x => x && x.src).filter(x => x.src !== 'assets/atlas/oficial/dos-ciudades.webp').filter(x => (filter === 'Todas' || x.category === filter) && x.title.toLocaleLowerCase('es').includes(q));
        const grid = $('#v4-gallery-grid');
        grid.replaceChildren();
        $('#v4-gallery-count').textContent = items.length + ' obras';
        for (const item of items) {
            const b = btn('', () => openImage(item, items), 'v4-art');
            b.append(makeImage(item.src, item.title), el('span', item.title), el('small', item.category));
            grid.append(b);
        }
        if (!items.length)
            grid.append(el('p', 'No se han encontrado ilustraciones.'));
    }
    $('#v4-gallery-filter').onchange = renderGallery;
    $('#v4-gallery-search').oninput = renderGallery;
    renderGallery();
})();
