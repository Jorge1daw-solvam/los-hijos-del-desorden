// Sala de lectura y marcapáginas.
(() => {
    "use strict";
    const { $, $$, el, button, load, save, earn } = window.LHDD;
    const page = $('#reader-page');
    if (!page)
        return;

    const samples = window.LHDD_LECTURAS;
    const { novels } = window.LHDD.market;
    const shortcut = $('#retomar');
    const resume = $('#reader-resume');
    const status = $('#reader-status');
    const night = $('#reader-night');
    let bi, pi;

    function render(book, part) {
        bi = book;
        pi = part;
        const sample = samples[bi];
        const total = sample.length - 1;
        status.textContent = '';
        page.replaceChildren(
            el('div', `${novels[bi].name} · Fragmento ${pi + 1}/${total}`, 'v2-compact'),
            el('h3', sample[0]),
            el('p', sample[pi + 1])
        );
        $$('button', $('#reader-tabs')).forEach((b, i) => b.setAttribute('aria-pressed', String(i === bi)));
        $('#reader-prev').disabled = pi === 0;
        $('#reader-next').disabled = pi === total - 1;
    }

    // Los enlaces originales sin «fragmento» abren la primera página.
    function readerUrl(book, part) {
        const url = new URL(location.href);
        url.searchParams.set('libro', book + 1);
        if (part === 0)
            url.searchParams.delete('fragmento');
        else
            url.searchParams.set('fragmento', part + 1);
        return url;
    }

    function validPosition(book, part) {
        return Number.isInteger(book) && book >= 0 && book < samples.length &&
            Number.isInteger(part) && part >= 0 && part < samples[book].length - 1;
    }

    function restore() {
        const params = new URLSearchParams(location.search);
        const requested = Number(params.get('libro')) - 1;
        const book = validPosition(requested, 0) ? requested : 0;
        const part = Number(params.get('fragmento')) - 1;
        const validPart = validPosition(requested, part);
        render(book, validPart ? part : 0);
        if (params.has('libro') || params.has('fragmento')) {
            const url = readerUrl(bi, pi);
            if (url.href !== location.href)
                history.replaceState(history.state, '', url);
        }
    }

    function navigate(book, part) {
        const url = readerUrl(book, part);
        url.hash = 'v2-reader';
        if (url.href !== location.href)
            history.pushState(null, '', url);
        render(book, part);
    }

    samples.forEach((_, i) => $('#reader-tabs').append(button('Libro ' + ['I', 'II', 'III', 'IV'][i], () => {
        navigate(i, 0);
        earn('reader');
    })));
    $('#reader-prev').onclick = () => navigate(bi, pi - 1);
    $('#reader-next').onclick = () => {
        navigate(bi, pi + 1);
        earn('reader');
    };
    $('#reader-save').onclick = () => {
        const saved = save('bookmark', { bi, pi });
        status.textContent = saved ? 'Marcapáginas guardado.' : 'No se pudo guardar el marcapáginas.';
        if (saved) {
            updateBookmark();
            earn('reader');
        }
    };
    function updateBookmark() {
        const b = load('bookmark', null);
        const valid = validPosition(b?.bi, b?.pi);
        shortcut.hidden = resume.hidden = !valid;
        if (valid)
            $('span', shortcut).textContent = `${novels[b.bi].name} · Fragmento ${b.pi + 1}`;
    }

    shortcut.onclick = resume.onclick = event => {
        const b = load('bookmark', null);
        if (!b) {
            status.textContent = 'Todavía no hay marcapáginas disponible.';
            return;
        }
        if (!validPosition(b.bi, b.pi)) {
            status.textContent = 'El marcapáginas no es válido.';
            return;
        }
        navigate(b.bi, b.pi);
        if (event.currentTarget === shortcut) {
            page.focus({preventScroll:true});
            page.scrollIntoView({block:'start'});
        }
        status.textContent = 'Lectura recuperada.';
    };
    night.onclick = () => {
        night.setAttribute('aria-pressed', String(page.classList.toggle('night')));
    };
    window.addEventListener('storage', updateBookmark);
    window.addEventListener('pageshow', updateBookmark);
    updateBookmark();
    window.addEventListener('popstate', restore);
    restore();
})();
