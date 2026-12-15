// Visor de ilustraciones compartido.
(() => {
    "use strict";
    const { $, $$, el, btn } = window.LHDD;
    const light = el('dialog', undefined, 'v4-lightbox');
    document.body.append(light);
    let shown = [], activeImage = 0;
    let previousFocus = null;
    function makeImage(src, alt) {
        const im = el('img');
        im.src = src;
        im.alt = alt;
        im.loading = 'lazy';
        im.decoding = 'async';
        return im;
    }
    function openImage(item, collection) {
        previousFocus = document.activeElement;
        shown = collection?.length ? collection : [item];
        activeImage = Math.max(0, shown.findIndex(x => x.src === item.src));
        drawImage();
        if (!light.open)
            light.showModal();
    }
    function drawImage() {
        const item = shown[activeImage];
        if (!item)
            return;
        light.replaceChildren();
        const bar = el('div', undefined, 'v4-dialog-bar');
        bar.append(el('h3', item.title), btn('Cerrar ✕', () => light.close()));
        const image = makeImage(item.src, item.title);
        image.loading = 'eager';
        const controls = el('div', undefined, 'v4-tools');
        if (shown.length > 1)
            controls.append(btn('Anterior', () => stepImage(-1)), el('span', `${activeImage + 1} / ${shown.length}`), btn('Siguiente', () => stepImage(1)));
        controls.append(btn('Ampliar / reducir', () => light.classList.toggle('v4-zoom')));
        const original = el('a', 'Abrir imagen original', 'btn secondary');
        original.href = item.src;
        original.target = '_blank';
        original.rel = 'noopener';
        controls.append(original);
        light.append(bar, image, controls);
    }
    function stepImage(n) {
        activeImage = (activeImage + n + shown.length) % shown.length;
        drawImage();
    }
    light.addEventListener('keydown', e => {
        if (e.key === 'ArrowRight') {
            e.preventDefault();
            stepImage(1);
        }
        if (e.key === 'ArrowLeft') {
            e.preventDefault();
            stepImage(-1);
        }
    });
    light.addEventListener('close', () => {
        light.classList.remove('v4-zoom');
        previousFocus?.focus?.();
    });
    window.LHDD.openImage = openImage;
    document.addEventListener("click", e => {
        const b = e.target.closest("[data-v4-image]");
        if (b) {
            e.preventDefault();
            openImage({ src: b.dataset.v4Image, title: b.dataset.v4Title || "Ilustración" });
        }
    });
})();
