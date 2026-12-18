// La navegación compartida recoge las secciones disponibles al arrancar.
(() => {
    'use strict';
    const { $, el } = window.LHDD;
    const stories = window.LHDD_CUENTOS;
    if (!stories.length) return;
    const section = $('#cuentos');
    section.hidden = false;
    section.dataset.navLabel = 'Cuentos';
    for (const story of stories) {
        const card = el('article', undefined, 'cuento');
        const cover = el('img');
        Object.assign(cover, {loading: 'lazy', ...story.cover});
        const info = el('div', undefined, 'cuento-info');
        const read = el('a', 'Leer cuento completo', 'leer-cuento');
        read.href = '?cuento=' + encodeURIComponent(story.id) + '#v2-reader';
        read.setAttribute('aria-label', 'Leer cuento completo: ' + story.name);
        const resume = el('button', undefined, 'retomar-cuento');
        resume.type = 'button';
        resume.dataset.story = story.id;
        resume.hidden = true;
        info.append(el('h3', story.name),
            el('p', `${story.city} · ${story.chapters.length} capítulos · ${story.minutes} min`, 'cuento-datos'),
            el('p', story.synopsis));
        const stage = el('div', undefined, 'cuento-portada');
        stage.append(cover);
        info.append(read, resume);
        card.append(stage, info);
        $('#coleccion').append(card);
    }
})();
