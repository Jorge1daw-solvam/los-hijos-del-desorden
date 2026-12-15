// Fichas de facciones y miembros relacionados.
(() => {
    "use strict";
    const { $, $$, el, btn, button, load, save, earn, achievements, makeImage, persons, personById, links } = window.LHDD;
    if (!$('#v4-faction-tabs'))
        return;
    const factions = window.LHDD_FACCIONES;
    function renderFaction(i) {
        const f = factions[i], detail = $('#v4-faction-detail');
        detail.replaceChildren();
        detail.style.setProperty('--faction', f.color);
        const banner = el('div', undefined, 'v4-faction-banner');
        banner.style.backgroundImage = `linear-gradient(90deg,#101416ee,#10141633),url('${f.image}')`;
        banner.append(el('span', f.icon, 'v4-faction-icon'), el('p', f.city, 'eyebrow'), el('h3', f.name), el('blockquote', f.motto));
        const content = el('div', undefined, 'v4-faction-copy');
        for (const [k, v] of [['Historia', f.history], ['Objetivos', f.goals], ['Organización', f.structure], ['Conflicto', f.conflict]])
            content.append(el('h4', k), el('p', v));
        const extra = [['Sello de autoridad: sol alado y brújula, sobre azul.', 'Sede institucional: Consejo de Ascensión. La magistratura tramita expedientes y la Guardia protege las rutas.', 'Su política de acceso a registros y plataformas es el punto de contacto con las crónicas de la Gaceta.'], ['Emblema: engranaje abierto en cobre sobre granate.', 'Red vecinal: talleres, enlaces de pasarela y refugios de Galerías inferiores. No existe un mando único.', 'La Voz del Hollín recoge testimonios de sus barrios, sin representar automáticamente a cada célula.'], ['Sin emblema obligatorio ni sede única.', 'Profesionales y vecinos que cooperan por necesidad, con acuerdos puntuales.', 'No constituyen una facción política organizada.'], ['Emblema: herramientas cruzadas de latón sobre verde apagado.', 'Red de maestros y aprendices en ambos niveles, organizada por talleres. Custodia copias de planos y acuerda criterios de reparación.', 'La relación con el Consejo y la Resistencia es técnica, no subordinada; no se atribuye afiliación a personajes existentes.'], ['Emblema: ojo mecánico sobre fondo oscuro.', 'Archivo disperso de testimonios y copias, sin sede pública ni lista de integrantes.', 'Su función narrativa es preservar fuentes y contrastar versiones; no se confirma su intervención en ningún desenlace.']][i];
        content.append(el('h4', 'Identidad y presencia en el mundo'));
        for (const paragraph of extra)
            content.append(el('p', paragraph));
        content.append(el('h4', f.aff ? 'Miembros del archivo' : 'Miembros'));
        const members = el('div', undefined, 'v4-relations');
        if (f.aff)
            for (const c of persons().filter(c => c.aff === f.aff)) {
                const b = btn('', () => window.LHDD.openDossier(c.name), 'v4-relation');
                b.append(makeImage(c.img, c.name), el('strong', c.name));
                members.append(b);
            }
        else
            members.append(el('p', 'Sin miembros confirmados. No se han cambiado afiliaciones existentes.'));
        content.append(members);
        detail.append(banner, content);
        $$('#v4-faction-tabs button').forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)));
    }
    factions.forEach((f, i) => $('#v4-faction-tabs').append(btn(f.icon + ' ' + f.name, () => renderFaction(i))));
    renderFaction(0);
})();
