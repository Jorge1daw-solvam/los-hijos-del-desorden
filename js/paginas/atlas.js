// Cartografía interactiva. Las posiciones y textos están en datos/atlas.js.
(() => {
    "use strict";
    const { $, $$, el, btn, button, load, save, earn, achievements, makeImage, persons, personById, links } = window.LHDD;
    const { places: data, maps } = window.LHDD_ATLAS;
    for (const root of document.querySelectorAll('.atlas44')) {
        const scope = root.dataset.initial || 'general';
        const page = document.body.dataset.documentPage;
        const locked = root.dataset.locked;
        function reward(i) {
            if (i < 7)
                earn('world');
        }
        const $ = id => root.querySelector('[data-a44-id="' + id + '"]');
        let mode = root.dataset.initial || 'general', selected = 0, zoom = 1, pinsOn = true;
        const modal = $('modal'), frame = $('map-frame'), view = $('viewport');
        function setZoom(next) {
            const old = zoom;
            zoom = Math.max(1, Math.min(3, next));
            const cx = (view.scrollLeft + view.clientWidth / 2) / old, cy = (view.scrollTop + view.clientHeight / 2) / old;
            $('stage').style.width = zoom * 100 + '%';
            $('zoom').textContent = Math.round(zoom * 100) + '%';
            $('minus').disabled = zoom === 1;
            $('plus').disabled = zoom === 3;
            view.scrollLeft = zoom === 1 ? 0 : cx * zoom - view.clientWidth / 2;
            view.scrollTop = zoom === 1 ? 0 : cy * zoom - view.clientHeight / 2;
        }
        function choose(i) {
            selected = i;
            const r = data[i];
            $('detail-kicker').textContent = r.cityLabel + ' · ' + r.kind + ' ' + String(r.num).padStart(2, '0');
            $('detail-name').textContent = r.name;
            $('detail-desc').textContent = r.desc;
            $('detail-figure').hidden = !r.photo;
            if (r.photo) {
                $('detail-img').src = r.photo;
                $('detail-img').alt = r.name;
            }
            if ($('jump'))
                $('jump').textContent = 'Visitar ' + r.cityLabel;
            $('map-status').textContent = r.name + ' · ' + r.cityLabel;
            root.querySelectorAll('[data-point]').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.point === i)));
        }
        function render(next, keep) {
            if (locked && next !== locked)
                return;
            mode = next;
            root.dataset.map = mode;
            const m = maps[mode];
            root.querySelectorAll('.tab').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.map === mode)));
            $('map-title').textContent = m.sub;
            $('map-note').textContent = m.note;
            $('map-img').src = m.src;
            $('map-img').alt = m.name + ' con distritos y rutas';
            $('pins').replaceChildren();
            $('places').replaceChildren();
            $('list-title').textContent = mode === 'general' ? 'Los siete distritos' : 'Distritos e hitos';
            for (const [i, x, y] of m.points) {
                const r = data[i], b = document.createElement('button');
                b.type = 'button';
                b.className = 'pin' + (r.kind === 'Distrito' ? '' : ' landmark');
                b.dataset.point = i;
                b.dataset.cityMarker = r.route;
                b.style.left = (x / 720 * 100) + '%';
                b.style.top = (y / 540 * 100) + '%';
                b.textContent = mode === 'general' ? '•' : r.num;
                b.title = r.name;
                b.setAttribute('aria-label', r.name);
                b.onclick = () => {
                    choose(i);
                    reward(i);
                };
                $('pins').append(b);
                const a = document.createElement('button');
                a.type = 'button';
                a.className = 'place';
                a.dataset.point = i;
                const n = document.createElement('span');
                n.textContent = mode === 'general' ? '◇' : r.num;
                const text = document.createElement('div');
                text.textContent = r.name;
                const small = document.createElement('small');
                small.textContent = mode === 'general' ? r.cityLabel : r.kind;
                text.append(small);
                a.append(n, text);
                a.onclick = () => {
                    choose(i);
                    reward(i);
                };
                $('places').append(a);
            }
            setZoom(1);
            choose(keep && m.points.some(p => p[0] === selected) ? selected : m.points[0][0]);
            $('stage').classList.remove('fade');
            void $('stage').offsetWidth;
            $('stage').classList.add('fade');
        }
        root.querySelectorAll('.tab').forEach(b => b.onclick = () => render(b.dataset.map, true));
        // El mapa general enlaza con la página real de la ciudad, no cambia de plano.
        if ($('jump'))
            $('jump').onclick = () => {
                const city = data[selected].route;
                location.href = (city === 'celesta' ? 'celesta.html' : 'narveth.html') + '?distrito=' + selected + '#' + city + '-atlas';
            };
        $('minus').onclick = () => setZoom(zoom - .25);
        $('plus').onclick = () => setZoom(zoom + .25);
        $('reset').onclick = () => setZoom(1);
        $('toggle-pins').onclick = () => {
            pinsOn = !pinsOn;
            $('stage').classList.toggle('pins-off', !pinsOn);
            $('toggle-pins').setAttribute('aria-pressed', String(pinsOn));
        };
        $('toggle-legend').onclick = () => {
            const show = $('legend').hidden;
            $('legend').hidden = !show;
            $('toggle-legend').setAttribute('aria-pressed', String(show));
            $('toggle-legend').setAttribute('aria-expanded', String(show));
        };
        $('expand').onclick = () => {
            modal.append(frame);
            modal.showModal();
            $('expand').hidden = true;
            $('close').focus();
        };
        $('close').onclick = () => modal.close();
        modal.addEventListener('close', () => {
            $('map-home').append(frame);
            $('expand').hidden = false;
            $('expand').focus();
        });
        view.addEventListener('wheel', e => {
            if (e.ctrlKey || e.metaKey) {
                e.preventDefault();
                setZoom(zoom + (e.deltaY < 0 ? .25 : -.25));
            }
        }, { passive: false });
        // Cada página decide qué plano muestra mediante data-initial y data-locked.
        render(locked || mode, false);
        const district = new URLSearchParams(location.search).get('distrito');
        if (district !== null && maps[mode].points.some(p => p[0] === Number(district))) {
            choose(Number(district));
        }
    }
})();
