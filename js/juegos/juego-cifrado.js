// Minijuego independiente: juego-cifrado
(() => {
    "use strict";
    const { $, $$, el, btn, button, load, save, earn, achievements, makeImage, persons, personById, links } = window.LHDD;
    if (!$("#cipher-form"))
        return;
    const messages = ['EL VAPOR UNE', 'LA VERDAD RESISTE', 'DOS CIUDADES'];
    let ci = 0;
    function cipher() {
        $('#cipher-text').textContent = messages[ci].replace(/[A-Z]/g, c => String.fromCharCode(65 + (c.charCodeAt(0) - 65 + 3) % 26));
        $('#cipher-answer').value = '';
        $('#cipher-status').textContent = '';
    }
    $('#cipher-next').onclick = () => {
        ci = (ci + 1) % messages.length;
        cipher();
    };
    $('#cipher-form').onsubmit = e => {
        e.preventDefault();
        if ($('#cipher-answer').value.trim().toUpperCase().replace(/\s+/g, ' ') === messages[ci]) {
            $('#cipher-status').textContent = 'Mensaje descifrado.';
            earn('cipher');
        }
        else
            $('#cipher-status').textContent = 'Todavía no coincide. Retrocede tres letras.';
    };
    cipher();
})();
