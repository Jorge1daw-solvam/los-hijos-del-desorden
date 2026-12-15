// Expedientes de la página de personajes. No modifica las fichas de las ciudades.
(() => {
    'use strict';
    const { el, btn, persons, personById, links, makeImage } = window.LHDD;
    const dialog = el('dialog', undefined, 'v4-dossier ap-dossier');
    dialog.setAttribute('aria-labelledby', 'ap-dossier-name');
    document.body.append(dialog);
    let previousFocus = null;
    function openDossier(id) {
        const c = persons().find(p => String(p.id) === String(id) || p.name === id);
        if (!c) return;
        if (!dialog.open) previousFocus = document.activeElement;
        dialog.dataset.city = c.city;
        dialog.replaceChildren(); dialog.scrollTop = 0;
        const bar = el('div', undefined, 'ap-dossier-bar');
        const close = btn('Cerrar ✕', () => dialog.close(), 'ap-control');
        bar.append(el('span', 'ARCHIVO DEL DESORDEN / EXP. ' + String(c.id + 1).padStart(2, '0'), 'ap-kicker'), close);
        const layout = el('div', undefined, 'ap-dossier-layout');
        const left = el('aside', undefined, 'ap-dossier-left');
        const img = makeImage(c.img, c.name); img.loading = 'eager';
        const art = el('div', undefined, 'ap-dossier-art'); art.append(img);
        const toggle = el('div', undefined, 'ap-art-controls');
        const zoom = btn('Ampliar imagen', () => window.LHDD.openImage({title: img.alt, src: img.getAttribute('src')}), 'ap-control');
        if (c.fullBody) {
            let a,b;
            function show(full) { img.src = full ? c.fullBody : c.img; img.alt = full ? 'Vestuario de ' + c.name : c.name; a.setAttribute('aria-pressed', String(!full)); b.setAttribute('aria-pressed', String(full)); art.classList.toggle('ap-full', full); }
            a = btn('Retrato', () => show(false), 'ap-control'); b = btn('Cuerpo entero', () => show(true), 'ap-control'); toggle.append(a,b); show(false);
        }
        left.append(art,toggle,zoom,el('div', '«' + (c.quote || '') + '»', 'ap-quote'));
        const right = el('div', undefined, 'ap-dossier-main');
        const title = el('h2', c.name); title.id='ap-dossier-name';
        right.append(el('div', (c.city === 'celesta' ? '✧ CELESTA' : '⚙ NÁRVETH') + '  /  ' + c.role.toUpperCase(), 'ap-kicker'),title,el('p', c.profession, 'ap-dossier-profession'));
        const facts = el('dl', undefined, 'ap-facts');
        for (const [k,v] of [['Especialidad',c.specialty],['Personalidad',c.personality],['Afiliación',c.aff],['Rol narrativo',c.role]]) {
            const fact = el('div'); fact.append(el('dt',k),el('dd',v || 'Por definir')); facts.append(fact);
        }
        right.append(facts);
        const nav = el('div', undefined, 'ap-dossier-tabs'); nav.setAttribute('role','group'); nav.setAttribute('aria-label','Secciones del expediente');
        const panel = el('div', undefined, 'ap-dossier-panel');
        const tabs = [
            ['Historia', () => { panel.append(el('h3','Historia personal')); const lead = document.getElementById('ap-featured-copy')?.content.querySelector('[data-id="'+c.id+'"]')?.textContent.trim(); if(lead) panel.append(el('p',lead,'ap-dossier-lead')); if(c.summary) panel.append(el('p',c.summary)); if(c.history) panel.append(el('p',c.history)); }],
            ['Vestuario', () => { panel.append(el('h3','Objetos y vestimenta')); const inv=el('div',undefined,'ap-inventory'); for(const x of c.items || []) inv.append(el('span','⚙ '+x)); panel.append(inv); if(c.fullBody) panel.append(btn('Ver diseño de cuerpo entero',()=>toggle.children[1]?.click(),'ap-control')); }],
            ['Trayectoria', () => { panel.append(el('h3','Arco narrativo'),el('p',c.arc || ''),el('h3','Presencia en la saga'),el('p',c.cover || ''),el('h3','Los cuatro volúmenes'),el('p','Ejes de desarrollo narrativo, sin anticipar sucesos ni desenlaces.')); const list=el('ol',undefined,'ap-timeline'); for(const [j,beat] of (c.beats||[]).entries()){const li=el('li');li.append(el('strong',window.LHDD_UNIVERSO.books[j]),el('p',beat));list.append(li);} panel.append(list); }],
            ['Relaciones', () => { panel.append(el('h3','Vínculos narrativos')); const rel=el('div',undefined,'ap-related-grid');for(const [x,y,t] of links()){if(x!==c.id && y!==c.id)continue;const other=personById(x===c.id?y:x); if(!other)continue;const b=btn('',()=>openDossier(other.id),'ap-related');b.append(makeImage(other.img,other.name),el('strong',other.name),el('small',t));rel.append(b);} if(!rel.children.length)panel.append(el('p','No hay vínculos registrados.'));panel.append(rel); const link=el('a','Explorar red de relaciones','ap-control');link.href='personajes.html?personaje='+c.id+'#v2-relations';panel.append(link); }],
            ['Clasificado', () => { panel.append(el('h3','Archivo reservado'),el('p','Advertencia: este apartado contiene posibles revelaciones de la saga.'));const d=el('details',undefined,'ap-secret');d.append(el('summary','Romper el sello · mostrar información'),el('p',c.secret || 'Sin información confirmada.'));panel.append(d); }]
        ];
        function select(index) { [...nav.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(index===j))); panel.replaceChildren(); tabs[index][1](); }
        tabs.forEach(([label],i)=>nav.append(btn(label,()=>select(i),'ap-tab')));
        right.append(nav,panel); layout.append(left,right); dialog.append(bar,layout); select(0);
        if(!dialog.open) dialog.showModal(); close.focus();
    }
    window.LHDD.openDossier = openDossier;
    dialog.addEventListener('close',()=>previousFocus?.focus?.());
    document.addEventListener('click',e=>{const b=e.target.closest('[data-v4-person]'); if(b){e.preventDefault();openDossier(b.dataset.v4Person);}});
})();
