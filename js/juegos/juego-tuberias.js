// Minijuego independiente: juego-tuberias
(() => {
    "use strict";
    const { $, $$, el, btn, button, load, save, earn, achievements, makeImage, persons, personById, links } = window.LHDD;
    if (!$("#pipe-board"))
        return;
    let rotations = [];
    function pipes() {
        const board = $('#pipe-board');
        board.replaceChildren();
        for (let i = 0; i < 12; i++) {
            let b = button(rotations[i] ? '┃' : '━', () => {
                rotations[i] = 1 - rotations[i];
                pipes();
            }, '');
            b.setAttribute('aria-label', `Conducto ${i + 1}: ${rotations[i] ? 'vertical' : 'horizontal'}`);
            if (i >= 4 && i < 8 && !rotations[i])
                b.classList.add('connected');
            board.append(b);
        }
        if (rotations.slice(4, 8).every(r => !r)) {
            $('#pipe-status').textContent = '¡Circuito central conectado!';
            earn('pipes');
        }
        else
            $('#pipe-status').textContent = 'Conecta los cuatro conductos de la fila central.';
    }
    function newPipes() {
        rotations = Array.from({ length: 12 }, () => Math.random() < .5 ? 1 : 0);
        rotations[5] = 1;
        pipes();
    }
    $('#pipe-reset').onclick = newPipes;
    newPipes();
})();
