// Tráiler visual de Inicio.
(() => {
    "use strict";
    const { $, $$, el, btn, button, load, save, earn, achievements, makeImage, persons, personById, links } = window.LHDD;
    const frames = [['assets/ciudades/celesta/panoramicas/01-amanecer.webp', 'Una ciudad por encima de las nubes.'], ['assets/ciudades/narveth/panoramicas/01-panorama-industrial.webp', 'Otra sostiene el mundo entre vapor y hollín.'], ['assets/saga/ilustraciones/el-camino-de-la-rebelion.webp', 'Una generación que se niega a obedecer.'], ['assets/saga/ilustraciones/la-travesia-de-la-tormenta.webp', 'Dos ciudades. Un mismo cielo.']];
    const d = document.createElement('dialog');
    d.className = 'ed-trailer';
    d.setAttribute('aria-labelledby', 'ed-trailer-title');
    d.innerHTML = '<div class="ed-trailer-header"><h2 id="ed-trailer-title">Los Hijos del Desorden · Tráiler visual</h2><button class="btn secondary" type="button" data-close>Cerrar ✕</button></div><img alt="Ilustración de la saga"/><p aria-live="polite"></p><div class="ed-trailer-controls"><button class="btn secondary" type="button" data-prev>Anterior</button><span data-counter></span><button class="btn secondary" type="button" data-next>Siguiente</button><button class="btn secondary" type="button" data-pause></button></div>';
    document.body.append(d);
    let i = 0, timer = 0, paused = matchMedia('(prefers-reduced-motion: reduce)').matches;
    function show(n) {
        i = (n + frames.length) % frames.length;
        d.querySelector('img').src = frames[i][0];
        d.querySelector('p').textContent = frames[i][1];
        d.querySelector('[data-counter]').textContent = (i + 1) + ' / ' + frames.length;
    }
    function schedule() {
        clearInterval(timer);
        d.querySelector('[data-pause]').textContent = paused ? 'Reproducir' : 'Pausar';
        if (!paused && d.open)
            timer = setInterval(() => show(i + 1), 4800);
    }
    if ($('#ed-trailer-open'))
        $('#ed-trailer-open').onclick = () => {
            show(0);
            d.showModal();
            schedule();
        };
    d.querySelector('[data-close]').onclick = () => d.close();
    d.querySelector('[data-prev]').onclick = () => {
        show(i - 1);
        schedule();
    };
    d.querySelector('[data-next]').onclick = () => {
        show(i + 1);
        schedule();
    };
    d.querySelector('[data-pause]').onclick = () => {
        paused = !paused;
        schedule();
    };
    d.addEventListener('close', () => clearInterval(timer));
    d.addEventListener('keydown', e => {
        if (e.key === 'ArrowRight') {
            show(i + 1);
            schedule();
        }
        if (e.key === 'ArrowLeft') {
            show(i - 1);
            schedule();
        }
    });
})();

// La ciudad que ocupa el semicírculo superior determina el contenido.
(() => {
    const { $, $$, el, personById } = window.LHDD;
    const hero=$('.entrada'), seal=$('#cityEmblem');
    const sections = LHDD.nearViewport(section => {
        section.classList.add('loaded');
        for (const image of $$('img[data-src]', section))
            image.src = image.dataset.src;
    });
    sections.observe($('.elenco'));
    sections.observe($('.mundo'));
    const cities={
        inicio: {people:[0,17,6,9]},
        celesta: {
            name:'Celesta', people:[0,6,1,3],
            text:'Entre jardines suspendidos y puertos de dirigibles, Elián encuentra una brújula que apunta hacia abajo. En sus mapas, allí solo hay nubes.'
        },
        narveth: {
            name:'Nárveth', people:[17,9,10,11],
            text:'Bajo las pasarelas de cobre, Darien oye un latido detrás de una pared. Las calderas de su barrio llevan horas apagadas.'
        }
    };
    const prefersReduced = matchMedia('(prefers-reduced-motion: reduce)');
    for(let i=0;i<38;i++){
        const spark=el('i');
        spark.style.cssText='left:'+(i*37%100)+'%;bottom:'+(i*17%60)+'%;animation-delay:-'+(i*9%14)+'s;animation-duration:'+(7+i%8)+'s';
        $('.chispas').append(spark);
    }
    function portrait(id, mini){
        const p=personById(id);
        const b=el('button');
        b.type='button';
        b.dataset.v4Person=id;
        b.setAttribute('aria-label','Abrir expediente de '+p.name);
        const image=el('img');
        image.alt='';
        image.decoding='async';
        if (mini || $('.elenco').classList.contains('loaded')) image.src=p.img;
        else image.dataset.src=p.img;
        image.width=p.width;
        image.height=p.height;
        b.append(image,el('b',mini?p.name.replace('Comandante ','').split(' ')[0]:p.name));
        if(!mini) b.append(el('span',p.profession));
        return b;
    }
    function select(city, animate=true) {
        if (!Object.hasOwn(cities,city)) city='inicio';
        const data=cities[city];
        const initial=city==='inicio';
        const opposite=city==='narveth'?'celesta':'narveth';
        if (!initial)
            $(city === 'celesta' ? '.cielo' : '.calderas').classList.add('loaded');
        hero.dataset.city=city;
        seal.dataset.side=city;
        seal.setAttribute('aria-label','Girar el emblema y descubrir '+cities[opposite].name);
        $$('.selector button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.choice===city)));
        $('.titulo-saga').classList.toggle('solo-lectores', !initial);
        $('.presentacion').hidden=!initial;
        $('.seleccion').hidden=initial;
        const archive='personajes.html'+(initial?'':'?ciudad='+city);
        $('#explorar').href=initial?'saga.html':city+'.html';
        $('#explorar').textContent=initial?'Explorar la saga':'Entrar en '+data.name;
        $('#ed-trailer-open').hidden=!initial;
        $('#ver-archivo').hidden=initial;
        if (!initial) {
            $('#nombre-ciudad').textContent=data.name;
            $('#retrato-ciudad').textContent=data.text;
            $('#ver-archivo').href=archive;
            $('.grupo-local').replaceChildren(...data.people.slice(0,3).map(id=>portrait(id,true)));
        }
        $('#mas-personajes').href=archive;
        $('#mas-personajes').textContent=initial?'Todos los personajes':'Ver el reparto de '+data.name;
        $('#tit-reparto').textContent=initial?'Los protagonistas':'Personajes de '+data.name;
        $('.retratos').replaceChildren(...data.people.map(id=>portrait(id,false)));
        if(animate) {
            $('#anuncio').textContent=initial?'Inicio de la saga':data.name+' arriba. '+data.text;
            document.dispatchEvent(new Event('giro'));
            if(!prefersReduced.matches) {
                const copy=$('.relato');
                copy.getAnimations().forEach(a=>a.cancel());
                copy.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],{duration:540,easing:'ease-out'});
            }
        }
        const personLink=$('#menu [data-route="personajes"]');
        personLink.href=archive;
    }
    function go(city) {
        if(city===hero.dataset.city) return;
        const url=new URL(location.href);
        if(city==='inicio') url.searchParams.delete('ciudad');
        else url.searchParams.set('ciudad',city);
        url.hash='';
        history.pushState({city},'',url);
        select(city);
    }
    seal.onclick=()=>go(hero.dataset.city==='narveth'?'celesta':'narveth');
    for (const b of $$('.selector button')) b.onclick=()=>go(b.dataset.choice);
    $('.volver').onclick=()=>{go('inicio');seal.focus({preventScroll:true});};
    function restore(animate) {select(new URLSearchParams(location.search).get('ciudad') || 'inicio',animate);}
    window.addEventListener('popstate',()=>restore(true));
    restore(false);
})();
