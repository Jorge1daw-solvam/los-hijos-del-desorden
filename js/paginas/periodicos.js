// Hemeroteca de las dos ciudades y comparación de ediciones.
(() => {
    "use strict";
    const { $, $$, el, btn, button, load, save, earn, achievements, makeImage, persons, personById, links } = window.LHDD;
    if (!$('#v4-press-grid'))
        return;
    const issues = window.LHDD_EDICIONES;
    // Fotografías de las ediciones; las rutas corresponden a assets/ciudades/.
    const photos = {
        "celesta": [
            "assets/ciudades/celesta/panoramicas/01-amanecer.webp",
            "assets/ciudades/celesta/panoramicas/02-avenida-monumental.webp",
            "assets/ciudades/celesta/panoramicas/03-flota-aerea.webp",
            "assets/ciudades/celesta/panoramicas/04-noche-iluminada.webp"
        ],
        "hollin": [
            "assets/ciudades/narveth/panoramicas/01-panorama-industrial.webp",
            "assets/ciudades/narveth/panoramicas/02-calles-y-talleres.webp",
            "assets/ciudades/narveth/panoramicas/03-atardecer.webp",
            "assets/ciudades/narveth/panoramicas/04-noche-de-calderas.webp"
        ]
    };
    function renderPress() {
        const i = Number($('#v4-press-issue').value), issue = issues[i], grid = $('#v4-press-grid');
        grid.replaceChildren();
        grid.classList.toggle('v4-single-paper', $('#v4-press-view').value !== 'ambas');
        $('#v4-press-compare').setAttribute('aria-pressed', String($('#v4-press-view').value === 'ambas'));
        for (const city of ['celesta', 'hollin']) {
            if ($('#v4-press-view').value !== 'ambas' && city !== $('#v4-press-view').value)
                continue;
            const paper = el('article', undefined, 'v4-paper ' + city);
            const a = issue[city];
            paper.append(el('div', 'EDICIÓN ' + String(i + 1).padStart(2, '0') + ' · FICCIÓN', 'v4-paper-kicker'), el('h3', city === 'celesta' ? 'La Gaceta de Celesta' : 'La Voz del Hollín'), el('small', city === 'celesta' ? 'Comunicados y vida de la ciudad superior' : 'Publicación clandestina de los barrios inferiores'), makeImage(photos[city][i], issue.topic), el('h4', a[0]), el('p', a[1]), el('p', a[2]), el('h5', city === 'celesta' ? 'Nota de la redacción' : 'Desde los barrios'), el('p', [['La Gaceta recuerda que las rutas de suministro conectan las plataformas con los niveles de servicio. Los expedientes de autorización pueden consultarse en el archivo correspondiente.', 'Las redes de mensajería recuerdan que cada permiso afecta a las familias que dependen del transporte entre niveles.'], ['La inspección de la red forma parte de las obligaciones de suministro establecidas tras el Pacto de las Calderas.', 'Los talleres reclaman que el Pacto de las Calderas se lea también desde la experiencia de quienes mantienen sus mecanismos.'], ['Las solicitudes de consulta se tramitan a través del Consejo de Ascensión y de sus responsables de conservación.', 'Los testimonios de los barrios recuerdan que la memoria de la Noche del Silencio no depende únicamente de los archivos oficiales.']][i][city === 'celesta' ? 0 : 1]), el('small', 'Crónica del archivo de la web · ficción; no sustituye al manuscrito.'));
            grid.append(paper);
        }
    }
    $('#v4-press-issue').onchange = renderPress;
    $('#v4-press-view').onchange = renderPress;
    $('#v4-press-compare').onclick = () => {
        $('#v4-press-view').value = 'ambas';
        renderPress();
    };
    renderPress();
    const city = new URLSearchParams(location.search).get('ciudad');
    if (['celesta', 'hollin'].includes(city)) {
        $('#v4-press-view').value = city;
        renderPress();
    }
})();
