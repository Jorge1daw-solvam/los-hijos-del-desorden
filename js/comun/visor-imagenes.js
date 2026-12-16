// Visor de ilustraciones compartido.
(() => {
    "use strict";
    const { el, btn } = window.LHDD;
    const light = el('dialog', undefined, 'v4-lightbox');
    document.body.append(light);
    let shown = [], activeImage = 0;
    let previousFocus = null;
    const bar = el('div', undefined, 'v4-dialog-bar');
    const title = el('h3');
    title.id = 'visor-titulo';
    title.setAttribute('aria-live', 'polite');
    light.setAttribute('aria-labelledby', title.id);
    bar.append(title, btn('Cerrar ✕', () => light.close()));
    const image = el('img');
    image.decoding = 'async';
    const controls = el('div', undefined, 'v4-tools');
    const prev = btn('Anterior', () => stepImage(-1));
    const counter = el('span');
    const next = btn('Siguiente', () => stepImage(1));
    const zoom = btn('Ampliar / reducir', () => {
        zoom.setAttribute('aria-pressed', String(light.classList.toggle('v4-zoom')));
    });
    const original = el('a', 'Abrir imagen original', 'btn secondary');
    original.target = '_blank';
    original.rel = 'noopener';
    controls.append(prev, counter, next, zoom, original);
    light.append(bar, image, controls);

    function openImage(item, collection) {
        if (!light.open)
            previousFocus = document.activeElement;
        shown = collection?.length ? collection : [item];
        activeImage = Math.max(0, shown.findIndex(x => x.src === item.src));
        prev.hidden = counter.hidden = next.hidden = shown.length < 2;
        zoom.setAttribute('aria-pressed', 'false');
        light.classList.remove('v4-zoom');
        drawImage();
        if (!light.open)
            light.showModal();
    }
    // Mantener los controles en el DOM conserva el foco al cambiar de obra.
    function drawImage() {
        const item = shown[activeImage];
        title.textContent = item.title;
        image.alt = item.title;
        image.src = original.href = item.src;
        counter.textContent = `${activeImage + 1} / ${shown.length}`;
    }
    function stepImage(n) {
        if (shown.length < 2) return;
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
