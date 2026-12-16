// Prueba de afinidad, retos locales y memoria.
(() => {
    "use strict";
    const { $, $$, el, btn, button, load, save, earn, achievements, makeImage, persons, personById, links } = window.LHDD;
    const questions = [{ q: '¿Qué protegerías primero?', a: [['La estabilidad de la ciudad', 'celesta'], ['A quienes sostienen sus cimientos', 'hollin']] }, { q: '¿Qué herramienta elegirías?', a: [['Un mapa y una brújula', 'celesta'], ['Una llave inglesa y piezas recuperadas', 'hollin']] }, { q: '¿Qué te parece más peligroso?', a: [['El caos sin normas', 'celesta'], ['Un orden que nadie puede cuestionar', 'hollin']] }];
    let qi = 0, score = 0;
    const quiz = document.getElementById('quiz');
    if (document.getElementById('startQuiz'))
        document.getElementById('startQuiz').onclick = () => {
            qi = 0;
            score = 0;
            document.getElementById('quizResult').textContent = '';
            quiz.classList.add('open');
            renderQuestion();
            const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
            quiz.scrollIntoView({ behavior: reduced ? 'instant' : 'smooth', block: 'center' });
        };
    function renderQuestion() {
        const q = questions[qi];
        document.getElementById('quizStep').textContent = `Pregunta ${qi + 1} de ${questions.length}`;
        document.getElementById('quizQuestion').textContent = q.q;
        const opts = document.getElementById('quizOptions');
        opts.innerHTML = '';
        q.a.forEach(([label, city]) => {
            const b = document.createElement('button');
            b.className = 'btn secondary';
            b.textContent = label;
            b.onclick = () => {
                if (city === 'celesta')
                    score++;
                qi++;
                if (qi < questions.length)
                    renderQuestion();
                else {
                    document.getElementById('quizStep').textContent = 'Resultado';
                    document.getElementById('quizQuestion').textContent = score >= 2 ? 'Tu lugar está en Celesta' : 'Tu lugar está en Nárveth';
                    opts.innerHTML = '';
                    document.getElementById('quizResult').textContent = score >= 2 ? 'Buscas estructura, conocimiento y una visión amplia. Pero recuerda: incluso las ciudades más altas tienen cimientos.' : 'Valoras la comunidad, la resistencia y la autonomía. Pero recuerda: incluso quienes viven abajo necesitan imaginar otro futuro.';
                    const b = document.createElement('button');
                    b.className = 'btn';
                    b.textContent = 'Explorar mi ciudad';
                    b.onclick = () => location.href = score >= 2 ? 'celesta.html' : 'narveth.html';
                    opts.appendChild(b);
                    document.getElementById('quizQuestion').focus();
                }
            };
            opts.appendChild(b);
        });
        document.getElementById('quizQuestion').focus({ preventScroll: qi === 0 });
    }
    function playRoute() {
        const r = ['La corriente del este es estable. Ruta despejada: has llegado al puerto alto.', 'Una bolsa de niebla cubre los puentes. Reduce presión y busca el faro de cobre.', 'Has elegido una corriente descendente. El mapa te conduce hacia Nárveth.'];
        document.getElementById('routeResult').textContent = r[Math.floor(Math.random() * r.length)];
    }
    function playValve() {
        const result = document.getElementById('valveResult');
        const n = Math.floor(Math.random() * 3);
        result.innerHTML = '';
        const p = document.createElement('p');
        p.textContent = 'La aguja tiembla. ¿Qué válvula cierras primero?';
        result.appendChild(p);
        ['Válvula de retorno', 'Válvula de descarga', 'Válvula de alimentación'].forEach((t, i) => {
            const b = document.createElement('button');
            b.className = 'btn secondary';
            b.style.margin = '5px';
            b.textContent = t;
            b.onclick = () => {
                result.textContent = i === n ? 'Presión estabilizada. Has salvado la caldera.' : 'La presión cae. No era esa válvula. Vuelve a intentarlo.';
            };
            result.appendChild(b);
        });
    }
    window.playRoute = playRoute;
    window.playValve = playValve;
    document.querySelectorAll('.memory-game').forEach(g => {
        let seq = [], pos = 0, token = 0;
        let keys = [...g.querySelectorAll('.memory-key')], status = g.querySelector('.memory-status');
        const sleep = ms => new Promise(r => setTimeout(r, ms));
        async function round(t) {
            pos = 0;
            seq.push(Math.floor(Math.random() * 4));
            keys.forEach(k => k.disabled = true);
            status.textContent = 'Observa la secuencia · ronda ' + seq.length;
            for (let i of seq) {
                if (t !== token)
                    return;
                keys[i].classList.add('lit');
                await sleep(550);
                keys[i].classList.remove('lit');
                await sleep(250);
            }
            if (t !== token)
                return;
            keys.forEach(k => k.disabled = false);
            status.textContent = 'Repite la secuencia';
        }
        g.querySelector('.memory-start').onclick = () => {
            token++;
            seq = [];
            round(token);
        };
        keys.forEach((k, i) => k.onclick = () => {
            if (i !== seq[pos]) {
                keys.forEach(k => k.disabled = true);
                status.textContent = 'Fin del desafío. Rondas superadas: ' + (seq.length - 1);
                return;
            }
            pos++;
            if (pos === seq.length) {
                keys.forEach(k => k.disabled = true);
                status.textContent = '¡Correcto!';
                let t = token;
                setTimeout(() => {
                    if (t === token)
                        round(t);
                }, 800);
            }
        });
    });
})();
