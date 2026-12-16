// Menú, enlaces HTML reales, medallón y compatibilidad con marcadores antiguos.
(() => {
    "use strict";
    const { $, $$, el, btn, button, load, save, earn, achievements, makeImage, persons, personById, links } = window.LHDD;
    const page = document.body.dataset.page, mode = document.body.dataset.mode;
    const menu = $('#abrir-menu'), nav = $('#menu'), account = $('#ed-account-menu'), universe = $('#universos');
    const menus = [account,universe];
    function closeMenu() {
        nav.classList.remove('abierto');
        menu.setAttribute('aria-expanded','false');
        universe.open=false;
    }
    // Al cambiar de diseño, descartar el estado del menú anterior.
    matchMedia('(max-width: 980px)').addEventListener('change', event => {
        const focused = document.activeElement;
        closeMenu();
        if (event.matches && nav.contains(focused))
            menu.focus();
        else if (!event.matches && focused === menu)
            nav.querySelector('a').focus();
    });
    menu.onclick = () => {
        if (nav.classList.contains('abierto')) return closeMenu();
        nav.classList.add('abierto');
        nav.scrollTop = 0;
        menu.setAttribute('aria-expanded','true');
    };
    document.addEventListener('click', e => {
        for(const target of menus) if(!target.contains(e.target)) target.open=false;
        if(!menu.contains(e.target) && (!nav.contains(e.target) || e.target.closest('a'))) closeMenu();
    });
    document.addEventListener('keydown', e => {
        if(e.key!=='Escape') return;
        const open = menus.find(m=>m.open);
        if(open) {
            open.open=false;
            open.querySelector('summary').focus();
        } else if (nav.classList.contains('abierto')) {
            closeMenu();
            menu.focus();
        }
    });
    document.addEventListener('focusin', e => {
        if(!menu.contains(e.target) && !nav.contains(e.target)) closeMenu();
        for(const target of menus) if(!target.contains(e.target)) target.open=false;
    });
    if(mode!=='neutral') nav.querySelector('[data-route="personajes"]').href='personajes.html?ciudad='+page;
    const highlight = mode === 'neutral' ? page : 'ciudades';
    const current=nav.querySelector('[data-route="'+highlight+'"]');
    current?.setAttribute('aria-current','page');
    if(universe.contains(current)) universe.classList.add('actual');
    const sub = $('.subsecciones');
    const sections = $$('main [data-nav-label]');
    if (sections.length > 1 && page !== 'inicio') {
        for (const section of sections) {
            const a = el('a',section.dataset.navLabel);
            a.href='#'+section.id;
            sub.append(a);
        }
        sub.hidden=false;
    }
    const seal = $('#cityEmblem');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    if (seal && mode !== 'neutral') {
        const to = mode === 'celesta' ? 'narveth' : 'celesta';
        seal.dataset.side = page;
        seal.setAttribute('aria-label','Girar el emblema y viajar a '+(to==='celesta'?'Celesta':'Nárveth'));
        let change;
        const reset=()=>{
            clearTimeout(change);
            seal.dataset.side = page;
            seal.disabled = false;
        };
        window.addEventListener('pageshow',reset);
        seal.onclick = () => {
            seal.disabled = true;
            seal.dataset.side = to;
            document.dispatchEvent(new Event('giro'));
            change = setTimeout(()=>location.assign(to+'.html'),reduced.matches?0:870);
        };
        for (const other of $$('button[data-href="'+to+'.html"]')) {
            other.addEventListener('click',event=>{event.stopPropagation();seal.click()});
        }
    }
    $$('.mode-btn').forEach(b => b.classList.toggle('active', b.dataset.target === mode));
    document.addEventListener('click', e => {
        const b = e.target.closest('button[data-href]');
        if (!b)
            return;
        e.preventDefault();
        const url = new URL(b.dataset.href, location.href);
        if (url.pathname === location.pathname && url.search === location.search && url.hash)
            location.hash = url.hash;
        else
            location.href = b.dataset.href;
    });
    function oldHash() {
        const h = location.hash;
        if (page === 'atlas') {
            const oldCity = new URLSearchParams(location.search).get('ciudad');
            if (h === '#planos-celesta' || h === '#planos-narveth') {
                const city = h === '#planos-celesta' ? 'celesta' : 'narveth';
                location.replace(city + '.html#' + (city==='narveth'?'hollin':city) + '-atlas');
                return;
            }
            if (oldCity === 'celesta' || oldCity === 'hollin') {
                location.replace((oldCity === 'celesta' ? 'celesta' : 'narveth') + '.html#' + oldCity + '-atlas');
                return;
            }
        }
        if (!h.startsWith('#/'))
            return;
        const [p, id] = h.slice(2).split('/');
        if (p === 'universo' && id === 'v2-world') {
            location.replace('atlas.html');
            return;
        }
        if (id === 'celesta-atlas' || id === 'hollin-atlas') {
            const target = id === 'celesta-atlas' ? 'celesta' : 'narveth';
            if (page === target) {
                history.replaceState(null, '', '#' + id);
                document.getElementById(id)?.scrollIntoView();
            } else {
                location.replace(target + '.html#' + id);
            }
            return;
        }
        if (id && document.getElementById(id)) {
            history.replaceState(null, '', '#' + id);
            document.getElementById(id).scrollIntoView();
        }
        else if (p !== page && ['inicio','saga','atlas','ciudades','celesta','narveth','universo','tienda','perfil','personajes','periodicos','juegos','facciones','galeria'].includes(p)) {
            location.replace((p === 'inicio' ? 'index' : p) + '.html' + (id ? '#' + id : ''));
        }
        else
            history.replaceState(null, '', location.pathname + location.search);
    }
    oldHash();
    const archive = document.getElementById(location.hash.slice(1));
    if (archive?.matches('details.atlas44-archive')) archive.open = true;
})();

// Paisaje sonoro sintetizado localmente. Solo empieza con un gesto del lector.
(() => {
    const button=document.querySelector('.audio-btn');
    const Engine=window.AudioContext||window.webkitAudioContext;
    if(!Engine) {button.hidden=true;return;}
    let ctx, gain, timer, tick=0, enabled=false;
    const notes=[220,329.63,440,493.88,392,293.66,246.94,329.63,196,293.66,392,440];
    function tone(f,start,duration,volume,kind='sine',attack=.02) {
        const osc=ctx.createOscillator(), envelope=ctx.createGain();
        osc.type=kind;
        osc.frequency.value=f;
        envelope.gain.setValueAtTime(.00001,start);
        envelope.gain.exponentialRampToValueAtTime(volume,start+attack);
        envelope.gain.exponentialRampToValueAtTime(.00001,start+duration);
        osc.connect(envelope).connect(gain);
        osc.start(start);
        osc.stop(start+duration+.01);
    }
    function music(){
        if(!enabled || document.hidden) return;
        const t=ctx.currentTime;
        const base=notes[tick%notes.length];
        if(tick%4===0){
            tone(base/2,t,10,.15,'sine',1.8);
            tone(base/2+1.3,t,9,.08,'sine',1.8);
            tone(base*.75,t,9,.07,'sine',1.5);
        }
        tone(base,t,4,.075,'sine',.13);
        tone(base*2.002,t,2,.014);
        for(let i=0;i<3;i++)tone(i===0?1020:770,t+.6*i,.065,.016,'triangle',.003);
        tick++;
    }
    button.onclick=async()=>{
        if(!ctx) {ctx=new Engine();gain=ctx.createGain();gain.connect(ctx.destination);}
        enabled=!enabled;
        const title=(enabled?'Desactivar':'Activar')+' sonido ambiente';
        button.setAttribute('aria-label',title);
        button.title=title;
        button.setAttribute('aria-pressed',String(enabled));
        clearInterval(timer);
        if(enabled) {
            await ctx.resume();
            gain.gain.setTargetAtTime(.65,ctx.currentTime,.05);
            music();
            timer=setInterval(music,1800);
        } else gain.gain.setTargetAtTime(0,ctx.currentTime,.035);
    };
    document.addEventListener('visibilitychange',()=>{
        if(ctx && enabled) document.hidden?ctx.suspend():ctx.resume();
    });
    document.addEventListener('giro',()=>{
        if(!enabled) return;
        for(let j=0;j<11;j++)tone(470-j*29,ctx.currentTime+.036*j+.003*j*j,.13,.06,'triangle',.003);
    });
})();
