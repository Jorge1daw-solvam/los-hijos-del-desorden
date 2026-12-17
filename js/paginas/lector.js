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
    const reader = $('#v2-reader');
    const focus = $('#reader-focus');
    const smaller = $('#reader-smaller');
    const larger = $('#reader-larger');
    const mark = $('#reader-mark');
    let bi, pi, blocks, current = 0;
    let timer, intentUntil = 0;
    const sizes = [1, 1.125, 1.25, 1.5, 1.75, 2];
    const preferences = load('reader', {});
    let size = Number.isInteger(preferences.size) && sizes[preferences.size] ? preferences.size : 2;

    function content(book, part) {
        const value = samples[book][part + 1];
        return Array.isArray(value) ? value : [value];
    }

    function blockElement(item) {
        if (typeof item === 'string') return el('p', item);
        const image = el('img');
        image.loading = 'lazy';
        image.src = item.src;
        image.alt = item.alt;
        image.width = item.width;
        image.height = item.height;
        return image;
    }

    function render(book, part) {
        flush();
        bi = book;
        pi = part;
        const sample = samples[bi];
        const total = sample.length - 1;
        status.textContent = '';

        intentUntil = current = 0;
        const novel = novels[bi];
        const front = el('div', undefined, 'reader-front');
        const cover = blockElement({...novel, src: novel.img, alt: ''});
        front.append(cover, el('div', novel.name), el('h3', sample[0]));
        const text = el('div', undefined, 'reader-text');
        blocks = content(bi, pi).map(blockElement);
        text.append(el('div', `Fragmento ${pi + 1} de ${total}`, 'v2-compact'), ...blocks);
        page.replaceChildren(front, text);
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
        if (location.hash !== '#v2-reader' && document.body.classList.contains('reading-focus'))
            toggleFocus(false);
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

    function navigate(book, part, index = 0) {
        const url = readerUrl(book, part);
        url.hash = 'v2-reader';
        if (url.href !== location.href)
            history.pushState(null, '', url);
        render(book, part);
        current = index;
        page.focus({preventScroll:true});
        reveal();
        remember();
    }

    function reveal() {
        (current ? blocks[current] : page).scrollIntoView({
            block: current ? 'center' : 'start', behavior: 'instant'
        });
    }

    // Elegir una muestra en la estantería sí expresa intención de lectura.
    $$('#books .leer-libro').forEach(link => link.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0)
            return;
        const book = Number(new URL(link.href).searchParams.get('libro')) - 1;
        if (!validPosition(book, 0)) return;
        event.preventDefault();
        navigate(book, 0);
        earn('reader');
    }));

    samples.forEach((_, i) => $('#reader-tabs').append(button('Libro ' + ['I', 'II', 'III', 'IV'][i], () => {
        navigate(i, 0);
        earn('reader');
    })));
    $('#reader-prev').onclick = () => navigate(bi, pi - 1);
    $('#reader-next').onclick = () => {
        navigate(bi, pi + 1);
        earn('reader');
    };
    // Los fragmentos actuales solo tienen ordinal dentro de su novela.
    function position(key) {
        const data = load(key, null);
        if (!data) return;
        if (data.version === 2) {
            const book = novels.findIndex(n => n.id === data.work);
            const { pi: part, block } = data;
            if (validPosition(book, part) && Number.isInteger(block) &&
                block >= 0 && block < content(book, part).length)
                return { bi: book, pi: part, block };
        } else if (data.version === undefined && validPosition(data.bi, data.pi)) {
            return { bi: data.bi, pi: data.pi, block: 0 };
        }
    }

    function updateBookmark() {
        const manual = position('bookmark');
        const last = position('reading') || manual;
        mark.hidden = !manual;
        shortcut.hidden = resume.hidden = !last;
        if (last)
            $('span', shortcut).textContent = `${novels[last.bi].name} · Fragmento ${last.pi + 1}`;
    }

    function remember(manual = false) {
        const data = { version: 2, work: novels[bi].id, bi, pi, block: current };
        const saved = save('reading', data);
        if (manual) {
            if (save('bookmark', data)) {
                status.textContent = 'Marcapáginas guardado.';
                earn('reader');
            } else {
                status.textContent = 'No se pudo guardar el marcapáginas.';
            }
        }
        if (!saved) status.textContent = 'No se pudo guardar el progreso en este navegador.';
        updateBookmark();
    }

    $('#reader-save').onclick = () => remember(true);
    shortcut.onclick = resume.onclick = mark.onclick = event => {
        const last = event.currentTarget === mark ? position('bookmark') :
            position('reading') || position('bookmark');
        if (last) navigate(last.bi, last.pi, last.block);
        else updateBookmark();
    };

    // Solo un gesto de lectura habilita el guardado al terminar el desplazamiento.
    function readingGesture() {
        const rect = page.getBoundingClientRect();
        if (rect.top < innerHeight && rect.bottom > 0)
            intentUntil = performance.now() + 1200;
    }
    function track() {
        if (!intentUntil || performance.now() > intentUntil) return;
        const mid = innerHeight / 2;
        if (blocks[0].getBoundingClientRect().top > mid ||
            blocks.at(-1).getBoundingClientRect().bottom < mid) return;
        while (current > 0 && blocks[current].getBoundingClientRect().top > mid) current--;
        while (current + 1 < blocks.length && blocks[current + 1].getBoundingClientRect().top <= mid) current++;
        clearTimeout(timer);
        timer = setTimeout(flush, 350);
    }
    function flush() {
        if (!timer) return;
        clearTimeout(timer);
        timer = null;
        remember();
    }
    for (const type of ['wheel', 'touchmove'])
        window.addEventListener(type, readingGesture, {passive:true});
    window.addEventListener('scroll', track, {passive:true});
    window.addEventListener('pagehide', flush);
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) flush();
    });

    function applySettings(dark, persist = true) {
        reader.classList.toggle('night', dark);
        night.setAttribute('aria-pressed', String(dark));
        smaller.disabled = size === 0;
        larger.disabled = size === sizes.length - 1;
        page.style.setProperty('--reader-size', sizes[size] + 'rem');
        if (persist && !save('reader', {size, dark}))
            status.textContent = 'No se pudieron guardar las preferencias.';
    }
    function resizeText(delta) {
        size += delta;
        applySettings(reader.classList.contains('night'));
        intentUntil = 0;
        if (current) reveal();
    }
    smaller.onclick = () => resizeText(-1);
    larger.onclick = () => resizeText(1);
    night.onclick = () => applySettings(!reader.classList.contains('night'));
    function toggleFocus(enabled) {
        document.body.classList.toggle('reading-focus', enabled);
        focus.setAttribute('aria-pressed', String(enabled));
        focus.textContent = enabled ? 'Salir del modo lectura' : 'Sin distracciones';
    }
    focus.onclick = () => {
        toggleFocus(!document.body.classList.contains('reading-focus'));
        intentUntil = 0;
        if (current) reveal();
        else reader.scrollIntoView({behavior:'instant'});
    };
    window.addEventListener('keydown', event => {
        if (event.key === 'Escape' && document.body.classList.contains('reading-focus')) {
            focus.click();
            focus.focus({preventScroll:true});
        }
        if (['ArrowDown','ArrowUp','PageDown','PageUp',' '].includes(event.key))
            readingGesture();
    });
    let width = innerWidth;
    window.addEventListener('resize', () => {
        if (innerWidth === width) return;
        width = innerWidth;
        intentUntil = 0;
        if (current && page.getBoundingClientRect().bottom > 0 &&
            page.getBoundingClientRect().top < innerHeight) reveal();
    });
    window.addEventListener('storage', updateBookmark);
    window.addEventListener('pageshow', updateBookmark);
    applySettings(preferences.dark === true, false);
    updateBookmark();
    window.addEventListener('popstate', restore);
    restore();
})();
