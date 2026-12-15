// Minijuego independiente: juego-aventura
(() => {
    "use strict";
    const { $, $$, el, btn, button, load, save, earn, achievements, makeImage, persons, personById, links } = window.LHDD;
    if (!$("#story-text"))
        return;
    const story = [['Un mensajero te entrega una carta sin sello. El puente está vigilado.', [['Buscar a Ada', 1], ['Descender a los talleres', 2]]], ['Ada reconoce una secuencia musical en la carta. Puedes compartirla con Liora o proteger al mensajero.', [['Consultar a Liora', 3], ['Acompañar al mensajero', 4]]], ['Mara ofrece refugio. La radio clandestina espera noticias.', [['Enviar un aviso a Tessa', 5], ['Ayudar a reparar la red', 4]]], ['Final: la carta entra en el archivo y se conserva una prueba. La verdad gana una oportunidad.', []], ['Final: proteges a quienes sostienen la red. Nadie queda atrás.', []], ['Final: la noticia atraviesa los distritos. La resistencia encuentra una nueva voz.', []]];
    function storyAt(i) {
        $('#story-text').textContent = story[i][0];
        const opts = $('#story-options');
        opts.replaceChildren();
        story[i][1].forEach(([t, j]) => opts.append(button(t, () => storyAt(j))));
        if (!story[i][1].length)
            earn('story');
    }
    $('#story-reset').onclick = () => storyAt(0);
    storyAt(0);
})();
