// Sala de lectura y marcapáginas.
(() => {
    "use strict";
    const { $, $$, el, button, load, save, earn } = window.LHDD;
    const page = $('#reader-page');
    if (!page)
        return;

    const samples = window.LHDD_LECTURAS;
    const { novels } = window.LHDD.market;
    // Las novelas se seleccionan por índice numérico y los cuentos por slug.
    const stories = new Map(window.LHDD_CUENTOS.map(story => [story.id, story]));
    const storyButtons = $$('.retomar-cuento');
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
        if (stories.has(book)) return stories.get(book).chapters[part].blocks;
        const value = samples[book][part + 1];
        return Array.isArray(value) ? value : [value];
    }

    function blockElement(item) {
        if (typeof item === 'string') return el('p', item);
        if (item.type === 'paragraph') {
            const paragraph = el('p');
            paragraph.append(item.italic ? el('em', item.text) : item.text);
            return paragraph;
        }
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
        const story = stories.get(book);
        const work = story || novels[book];
        const total = story ? story.chapters.length : samples[book].length - 1;
        const title = story ? story.chapters[part].title : samples[book][0];
        const label = story ? 'Capítulo' : 'Fragmento';
        status.textContent = '';
        intentUntil = current = 0;
        reader.classList.toggle('story', !!story);
        $('.reader-heading a').textContent = story ? '← Volver a la colección' : '← Volver a la biblioteca';
        $('.reader-heading a').href = story ? '#cuentos' : '#books';
        $('.reader-navigation').setAttribute('aria-label', story ? 'Capítulos' : 'Fragmentos');
        const front = el('div', undefined, 'reader-front');
        const cover = blockElement(story ? story.cover : {...work, src: work.img, alt: ''});
        front.append(cover);
        if (story) front.append(el('h3', work.name));
        else front.append(el('div', work.name), el('h3', title));
        const text = el('div', undefined, 'reader-text');
        blocks = content(book, part).map(blockElement);
        text.append(el('div', `${label} ${part + 1} de ${total}`, 'v2-compact'), ...blocks);
        if (story) text.insertBefore(el('h4', title), blocks[0]);
        if (story && !part && story.epigraph)
            text.insertBefore(el('blockquote', story.epigraph), blocks[0]);
        const tabs = $('#reader-tabs');
        (story ? front : $('.reader-heading')).append(tabs);
        const left = story ? el('div', undefined, 'story-cover') : front;
        if (story) left.append(front);
        page.replaceChildren(left, text);
        if (story && part === total - 1) {
            if (story.ending) text.append(el('div', story.ending, 'story-ending'));
            const end = el('nav', undefined, 'story-end');
            end.setAttribute('aria-label', 'Al terminar el cuento');
            for (const [name, href] of [['Volver a la colección', '#cuentos'], ...(window.LHDD_ENLACES_CUENTOS[story.id] || [])]) {
                const link = el('a', name);
                link.href = href;
                end.append(link);
            }
            page.append(end);
        }
        tabs.setAttribute('aria-label', story ? 'Seleccionar capítulo' : 'Seleccionar novela');
        tabs.replaceChildren(...(story ? story.chapters : novels).map((item, i) => {
            const tab = button(story ? item.title : 'Libro ' + item.roman, () => {
                navigate(story ? book : i, story ? i : 0);
                earn('reader');
            });
            tab.setAttribute('aria-pressed', String(i === (story ? part : book)));
            if (story) tab.setAttribute('aria-label', 'Capítulo ' + (i + 1) + '. ' + item.title);
            return tab;
        }));
        if (story && tabs.scrollWidth > tabs.clientWidth) {
            const selected = tabs.children[part];
            tabs.scrollLeft += selected.getBoundingClientRect().left - tabs.getBoundingClientRect().left
                + (selected.offsetWidth - tabs.clientWidth) / 2;
        }
        $('#reader-prev').disabled = pi === 0;
        $('#reader-next').disabled = pi === total - 1;
        updateBookmark();
    }

    // Los enlaces originales sin «fragmento» abren la primera página.
    function readerUrl(book, part) {
        const url = new URL(location.href);
        for (const key of ['libro', 'fragmento', 'cuento', 'capitulo'])
            url.searchParams.delete(key);
        if (stories.has(book)) {
            url.searchParams.set('cuento', book);
            if (part) url.searchParams.set('capitulo', stories.get(book).chapters[part].id);
            return url;
        }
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
        const story = stories.get(params.get('cuento'));
        if (story) {
            const index = story.chapters.findIndex(c => c.id === params.get('capitulo'));
            render(story.id, Math.max(0, index));
        }
        const requested = Number(params.get('libro')) - 1;
        const book = validPosition(requested, 0) ? requested : 0;
        const part = Number(params.get('fragmento')) - 1;
        const validPart = validPosition(requested, part);
        if (!story) render(book, validPart ? part : 0);
        if (story || params.has('libro') || params.has('fragmento') || params.has('cuento')) {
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
    $$('#books .leer-libro, .leer-cuento').forEach(link => link.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0)
            return;
        const params = new URL(link.href).searchParams;
        const book = params.get('cuento') || Number(params.get('libro')) - 1;
        if (!stories.has(book) && !validPosition(book, 0)) return;
        event.preventDefault();
        navigate(book, 0);
        earn('reader');
    }));

    $('#reader-prev').onclick = () => navigate(bi, pi - 1);
    $('#reader-next').onclick = () => {
        navigate(bi, pi + 1);
        earn('reader');
    };
    // Los fragmentos actuales solo tienen ordinal dentro de su novela.
    function storageKey(key, book) {
        return stories.has(book) ? `story:${book}:${key}` : key;
    }

    function position(key, bookId) {
        const data = load(storageKey(key, bookId), null);
        if (!data) return;
        const story = stories.get(bookId);
        if (story) {
            const part = story.chapters.findIndex(c => c.id === data.chapter);
            if (data.version !== 1 || data.story !== bookId || part < 0) return;
            const items = content(bookId, part);
            const block = data.blockId ? items.findIndex(item => item.id === data.blockId) : data.block;
            if (Number.isInteger(block) && block >= 0 && block < items.length)
                return {bi: bookId, pi: part, block};
            return;
        }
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
        const novel = position('reading') || position('bookmark');
        shortcut.hidden = !novel;
        if (novel)
            $('span', shortcut).textContent = `${novels[novel.bi].name} · Fragmento ${novel.pi + 1}`;
        for (const button of storyButtons) {
            const id = button.dataset.story;
            const last = position('reading', id) || position('bookmark', id);
            button.hidden = !last;
            if (last) {
                button.textContent = 'Continuar · Capítulo ' + (last.pi + 1);
                button.setAttribute('aria-label', button.textContent + ' de ' + stories.get(id).name);
            }
        }
        const manual = position('bookmark', bi);
        mark.hidden = !manual;
        resume.hidden = !(position('reading', bi) || manual);
    }

    function remember(manual = false) {
        const story = stories.get(bi);
        const data = story
            ? { version: 1, story: bi, chapter: story.chapters[pi].id,
                block: current, blockId: content(bi, pi)[current].id }
            : { version: 2, work: novels[bi].id, bi, pi, block: current };
        const saved = save(storageKey('reading', bi), data);
        if (manual) {
            if (save(storageKey('bookmark', bi), data)) {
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
    function resumeFrom(event) {
        const source = event.currentTarget;
        const id = source === shortcut ? undefined : source.dataset.story || bi;
        const last = source === mark ? position('bookmark', id) :
            position('reading', id) || position('bookmark', id);
        if (last) navigate(last.bi, last.pi, last.block);
        else updateBookmark();
    }
    for (const control of [shortcut, resume, mark, ...storyButtons])
        control.onclick = resumeFrom;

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
    window.addEventListener('popstate', restore);
    restore();
})();
