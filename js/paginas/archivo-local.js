// Documentos de la Biblioteca del Consejo y radio de la Resistencia.
(() => {
    "use strict";
    const { $, $$, el, btn, button, load, save, earn, achievements, makeImage, persons, personById, links } = window.LHDD;
    const d = document.createElement('dialog');
    d.style.cssText = 'max-width:min(90vw,600px);max-height:85vh;overflow:auto;padding:28px;background:#21160f;color:#f5e4ce;border:2px solid #b87936;border-radius:12px';
    document.body.append(d);
    function show(card, kind) {
        d.replaceChildren();
        let h = document.createElement('h2');
        h.textContent = card.querySelector('h3').textContent;
        h.id = 'archivo-local-titulo';
        d.setAttribute('aria-labelledby', h.id);
        d.append(h);
        let art = card.querySelector('img,svg');
        if (art) {
            let copy = art.cloneNode(true);
            copy.style.cssText = 'max-width:100%;max-height:260px;object-fit:contain;display:block;margin:auto';
            d.append(copy);
        }
        if (kind === 'person') {
            d.classList.add('person-dossier');
            const meta = document.createElement('dl');
            meta.className = 'profile-facts dossier-facts';
            for (const [k, v] of [['Ciudad', card.dataset.city === 'celesta' ? 'Celesta' : 'Nárveth'], ['Afiliación', card.dataset.aff], ['Rol narrativo', card.dataset.role], ['Especialidad', card.dataset.specialty], ['Personalidad', card.dataset.personality]]) {
                let dt = document.createElement('dt'), dd = document.createElement('dd');
                dt.textContent = k;
                dd.textContent = v || 'Por definir';
                meta.append(dt, dd);
            }
            d.append(meta);
        }
        else {
            d.classList.remove('person-dossier');
        }
        card.querySelectorAll('p').forEach(p => d.append(p.cloneNode(true)));
        let note = document.createElement('p');
        note.textContent = kind === 'product' ? 'Diseño conceptual. Sin venta real.' : kind === 'book' ? 'Sinopsis de la saga. Publicación pendiente.' : 'Archivo del universo narrativo. Contenido en desarrollo.';
        d.append(note);
        if (kind === 'product') {
            let b = document.createElement('button');
            b.className = 'btn';
            b.textContent = 'Guardar en favoritos';
            b.onclick = () => {
                try {
                    localStorage.setItem('favorito:' + h.textContent, '1');
                    b.textContent = 'Guardado';
                    refresh();
                }
                catch {
                    b.textContent = 'Almacenamiento no disponible';
                }
            };
            d.append(b);
        }
        let close = document.createElement('button');
        close.className = 'btn secondary';
        close.textContent = 'Cerrar';
        close.onclick = () => d.close();
        d.append(close);
        d.showModal();
    }
    for (let [selector, kind] of [['.archive-read', 'archive']])
        document.querySelectorAll(selector).forEach(b => {
            b.onclick = () => show(b.closest('article'), kind);
        });
})();
