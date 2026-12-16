// Expedientes, retratos, vestuario y arcos narrativos. Funciona incluso sin tarjetas de personajes en la página.
(() => {
    "use strict";
    const { $, $$, el, btn, button, load, save, earn, achievements, makeImage, persons, personById, links } = window.LHDD;
    const dossier = el('dialog', undefined, 'v4-dossier');
    document.body.append(dossier);
    let dossierFocus = null;
    function openDossier(name) {
        const c = persons().find(c => c.name === name || String(c.id) === String(name));
        if (!c)
            return;
        const i = c.id;
        if (!dossier.open)
            dossierFocus = document.activeElement;
        dossier.setAttribute('aria-label', 'Expediente de ' + c.name);
        dossier.replaceChildren();
        dossier.scrollTop = 0;
        const bar = el('div', undefined, 'v4-dialog-bar');
        bar.append(el('div', 'EXPEDIENTE ' + String(i + 1).padStart(2, '0') + ' / ' + persons().length, 'eyebrow'), btn('Cerrar ✕', () => dossier.close()));
        const layout = el('div', undefined, 'v4-dossier-layout'), left = el('div'), right = el('div');
        const portrait = makeImage(c.img, c.name);
        portrait.loading = 'eager';
        const artBox = el('div', undefined, 'v41-dossier-art');
        const artButton = btn('Ampliar retrato', () => window.LHDD.openImage({ title: c.name, src: portrait.getAttribute('src') }));
        const fullArt = c.fullBody;
        if (fullArt) {
            const toggle = el('div', undefined, 'v41-view-toggle');
            let a, b;
            function showBody(on) {
                portrait.src = on ? fullArt : c.img;
                portrait.alt = on ? 'Diseño de cuerpo entero de ' + c.name : c.name;
                a.setAttribute('aria-pressed', String(!on));
                b.setAttribute('aria-pressed', String(on));
                artButton.textContent = on ? 'Ampliar cuerpo entero' : 'Ampliar retrato';
            }
            a = btn('Retrato', () => showBody(false));
            b = btn('Cuerpo entero', () => showBody(true));
            toggle.append(a, b);
            left.append(toggle);
            showBody(false);
        }
        artBox.append(portrait, artButton);
        left.append(artBox);
        right.append(el('h2', c.name), el('p', (c.city === 'celesta' ? 'Celesta' : 'Nárveth') + ' · ' + c.role + ' · ' + c.aff, 'v4-dossier-tag'));
        const facts = el('dl', undefined, 'v4-facts');
        for (const [k, v] of [['Especialidad', c.specialty], ['Personalidad', c.personality], ['Afiliación', c.aff], ['Rol narrativo', c.role]]) {
            facts.append(el('dt', k), el('dd', v || 'Por definir'));
        }
        right.append(facts, el('h3', 'Historia personal'), el('p', c.history || c.summary || ''), el('blockquote', '«' + (c.quote || '') + '»'));
        right.append(el('h3', 'Objetos y vestimenta · archivo de diseño'));
        const inv = el('div', undefined, 'v4-inventory');
        for (const x of c.items || [])
            inv.append(el('span', x));
        right.append(inv, el('h3', 'Arco narrativo · continuidad editorial'), el('p', c.arc || ''), el('h3', 'Presencia en la saga'), el('p', c.cover));
        const arcList = el('ol', undefined, 'v41-arc-list');
        for (const [j, beat] of (c.beats || []).entries()) {
            const li = el('li');
            li.append(el('strong', window.LHDD_UNIVERSO.books[j]), el('p', beat));
            arcList.append(li);
        }
        right.append(el('h3', 'Trayectoria de los cuatro volúmenes'), el('p', 'Ejes de desarrollo narrativo, sin anticipar sucesos ni desenlaces.'), arcList);
        const rel = el('div', undefined, 'v4-relations');
        for (const [x, y, t] of links()) {
            if (x === i || y === i) {
                const other = personById(x === i ? y : x);
                const b = btn('', () => openDossier(other.name), 'v4-relation');
                b.append(makeImage(other.img, other.name), el('strong', other.name), el('small', t));
                rel.append(b);
            }
        }
        right.append(el('h3', 'Relaciones'), rel);
        const secret = el('details', undefined, 'v4-secret');
        secret.append(el('summary', 'Archivo clasificado · contiene revelaciones'), el('p', c.secret || 'Sin información confirmada.'));
        right.append(secret);
        layout.append(left, right);
        dossier.append(bar, layout);
        if (!dossier.open)
            dossier.showModal();
        bar.querySelector('button').focus();
    }
    dossier.addEventListener('close', () => dossierFocus?.focus?.());
    window.LHDD.openDossier = openDossier;
    document.addEventListener('click', e => {
        const b = e.target.closest('[data-v4-person],.dossier');
        if (!b)
            return;
        const name = b.dataset.v4Person || b.closest('.character')?.dataset.personId;
        if (name !== undefined) {
            e.preventDefault();
            openDossier(name);
        }
    });
})();
