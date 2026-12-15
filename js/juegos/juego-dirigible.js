// Minijuego independiente: juego-dirigible
(() => {
    "use strict";
    const { $, $$, el, btn, button, load, save, earn, achievements, makeImage, persons, personById, links } = window.LHDD;
    if (!$("#flight"))
        return;
    const canvas = $('#flight'), ctx = canvas.getContext('2d');
    let running = false, raf = 0, y = 110, t0 = 0, last = 0, obs = [], next = 0, move = 0;
    function draw() {
        ctx.fillStyle = '#182a39';
        ctx.fillRect(0, 0, 480, 220);
        ctx.fillStyle = '#b9a17c';
        for (let i = 0; i < 5; i++) {
            ctx.globalAlpha = .16;
            ctx.beginPath();
            ctx.ellipse(i * 120, 40 + i % 2 * 130, 65, 16, 0, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.globalAlpha = 1;
        ctx.fillStyle = '#cf9a5d';
        ctx.beginPath();
        ctx.ellipse(70, y, 28, 12, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#f6d5a2';
        ctx.fillRect(62, y + 10, 20, 7);
        for (const o of obs) {
            ctx.fillStyle = '#79614a';
            ctx.fillRect(o.x, 0, 30, o.top);
            ctx.fillRect(o.x, o.top + 85, 30, 220 - o.top - 85);
        }
        if (!running) {
            ctx.fillStyle = '#f4ddba';
            ctx.font = '16px Georgia';
            ctx.fillText('Ruta aérea · 15 segundos', 145, 110);
        }
    }
    draw();
    function finish(win) {
        running = false;
        cancelAnimationFrame(raf);
        $('#flight-status').textContent = win ? '¡Has llegado a Celesta!' : 'Colisión. Prueba otra ruta.';
        if (win)
            earn('flight');
    }
    function frame(t) {
        if (!running)
            return;
        const dt = Math.min(.05, (t - last) / 1000);
        last = t;
        y = Math.max(16, Math.min(204, y + move * 130 * dt));
        if (t > next) {
            obs.push({ x: 490, top: 25 + Math.random() * 90 });
            next = t + 1700;
        }
        for (const o of obs) {
            o.x -= 125 * dt;
            if (o.x < 98 && o.x + 30 > 42 && (y - 12 < o.top || y + 12 > o.top + 85)) {
                finish(false);
                draw();
                return;
            }
        }
        obs = obs.filter(o => o.x > -40);
        draw();
        let left = 15 - (t - t0) / 1000;
        $('#flight-status').textContent = Math.max(0, Math.ceil(left)) + ' s restantes';
        if (left <= 0) {
            finish(true);
            return;
        }
        raf = requestAnimationFrame(frame);
    }
    $('#flight-start').onclick = () => {
        cancelAnimationFrame(raf);
        running = true;
        obs = [];
        y = 110;
        move = 0;
        t0 = last = performance.now();
        next = t0 + 800;
        canvas.focus();
        raf = requestAnimationFrame(frame);
    };
    canvas.addEventListener('keydown', e => {
        if (['ArrowUp', 'ArrowDown'].includes(e.key)) {
            e.preventDefault();
            move = e.key === 'ArrowUp' ? -1 : 1;
        }
    });
    canvas.addEventListener('keyup', () => move = 0);
    canvas.addEventListener('blur', () => move = 0);
    for (const [id, d] of [['flight-up', -1], ['flight-down', 1]]) {
        $('#' + id).onclick = () => {
            if (running)
                y = Math.max(16, Math.min(204, y + d * 28));
        };
    }
})();
