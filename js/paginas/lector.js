// Sala de lectura y marcapáginas.
(() => {
    "use strict";
    const { $, $$, el, btn, button, load, save, earn, achievements, makeImage, persons, personById, links } = window.LHDD;
    if (!$("#reader-page"))
        return;
    const samples = window.LHDD_LECTURAS;
    const requested = Number(new URLSearchParams(location.search).get("libro"))-1;
    let bi = samples[requested] ? requested : 0, pi = 0;
    function read() {
        const p = $('#reader-page');
        p.replaceChildren(el('div', `Volumen ${bi + 1} · Fragmento de muestra · ${pi + 1}/2`, 'v2-compact'), el('h3', samples[bi][0]), el('p', samples[bi][pi + 1]));
        $$('button', $('#reader-tabs')).forEach((b, i) => b.setAttribute('aria-pressed', String(i === bi)));
        $('#reader-prev').disabled = pi === 0;
        $('#reader-next').disabled = pi === 1;
    }
    samples.forEach((_, i) => $('#reader-tabs').append(button('Libro ' + ['I', 'II', 'III', 'IV'][i], () => {
        bi = i;
        pi = 0;
        read();
        earn('reader');
    })));
    $('#reader-prev').onclick = () => {
        pi = 0;
        read();
    };
    $('#reader-next').onclick = () => {
        pi = 1;
        read();
        earn('reader');
    };
    $('#reader-save').onclick = () => {
        $('#reader-status').textContent = save('bookmark', { bi, pi }) ? 'Marcapáginas guardado.' : 'No se pudo guardar.';
        earn('reader');
    };
    $('#reader-resume').onclick = () => {
        let b = load('bookmark', null);
        if (b && samples[b.bi] && [0, 1].includes(b.pi)) {
            bi = b.bi;
            pi = b.pi;
            read();
            $('#reader-status').textContent = 'Lectura recuperada.';
        }
        else
            $('#reader-status').textContent = 'Todavía no hay marcapáginas.';
    };
    $('#reader-night').onclick = () => {
        $('#reader-page').classList.toggle('night');
    };
    read();
})();
