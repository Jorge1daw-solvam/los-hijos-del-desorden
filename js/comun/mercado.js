// Catálogo compartido por la estantería, los mercados, las fichas y la bolsa.
(() => {
    'use strict';
    const { el, makeImage, button }=window.LHDD;
    const all=window.LHDD_PRODUCTOS;
    const byId=id=>all.find(p=>p.id===id);
    const novels=all.filter(p=>p.number).sort((a,b)=>a.number-b.number);
    const cityName=p=>({celesta:'Celesta',hollin:'Nárveth',ambas:'Los Hijos del Desorden'}[p.city]);
    const currency=new Intl.NumberFormat('es-ES',{style:'currency',currency:'EUR'});
    const money=cents=>currency.format(cents/100);
    const price=(p,v)=>Math.round(100*(p.prices?.[v]??p.price));
    const url=(p,variant)=>'detalle.html?producto='+encodeURIComponent(p.slug)+(variant?'&opcion='+encodeURIComponent(variant):'');
    const iconPaths={
        bag:'<path d="M4.2 7.5h15.6l1.5 13.3H2.7zM8 9V6a4 4 0 1 1 8 0v3"/>',
        add:'<path d="M10 21H3L4.5 7h15l.5 4M8 9V6a4 4 0 0 1 8 0v3M17.5 13v9M13 17.5h9"/>',
        heart:'<path d="M12 20.7 4 13C-2 7.2 4.7.4 10.1 4.9L12 6.6l1.9-1.7C19.3.4 26 7.2 20 13Z"/>',
        remove:'<path d="M3 6h18M5.5 6l1 14.5h11L18.6 6M9 6V3h6v3m-5 4v7m4-7v7"/>',
        minus:'<path d="M5 12h14"/>', plus:'<path d="M5 12h14M12 5v14"/>',
        close:'<path d="m5 5 14 14m0-14L5 19"/>',
        down:'<path d="m6 9 6 6 6-6"/>',
        check:'<path d="m4 12 5 5L20 6"/>',
        book:'<path d="M12 6Q8 3 2 4v15q5-1 10 2 5-3 10-2V4q-6-1-10 2v15"/>',
        box:'<path d="M12 2 2 7v10l10 5 10-5V7L12 2ZM2 7l10 5 10-5M12 12v10m-5-17.5 10 5V14"/>',
        zoom:'<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 6 6M7 10.5h7M10.5 7v7"/>',
        search:'<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 6 6"/>',
        lock:'<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M7 10V7a5 5 0 0 1 10 0v3M12 14v3"/>',
        bookmark:'<path d="M5 3h14v18l-7-5-7 5V3Z"/>',
        pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
        receipt:'<path d="M5 2l3 2 4-2 4 2 3-2v20l-3-2-4 2-4-2-3 2V2ZM9 9h6m-6 4h6"/>',
        air:'<ellipse cx="12" cy="10" rx="10" ry="6"/><path d="M2 10h20M12 4c-6 2-6 10 0 12 6-2 6-10 0-12m-5 11 2 5h6l2-5"/>'
    };
    function icon(name){
        const wrap=el('span',undefined,'mc-icon');
        wrap.setAttribute('aria-hidden','true');
        wrap.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">'+iconPaths[name]+'</svg>';
        return wrap;
    }
    function iconButton(key,label,fn,cls='mc-tool'){
        const b=button('',fn,cls);
        b.append(icon(key));
        b.setAttribute('aria-label',label);
        b.title=label;
        return b;
    }
    function link(target,txt,cls){
        const a=el('a',txt,cls);
        a.href=target;
        return a;
    }
    function favorite(p){
        const b=iconButton('heart','Guardar en favoritos',()=>{
            const key='favorito:'+p.name;
            try{
                if(localStorage.getItem(key))localStorage.removeItem(key);
                else localStorage.setItem(key,'1');
                document.dispatchEvent(new Event('favoritos-cambiados'));
            }catch{b.title='Almacenamiento no disponible';}
        },'mc-like');
        b.dataset.favorite=p.id;
        setHeart(b);
        return b;
    }
    function setHeart(b){
        const p=byId(Number(b.dataset.favorite));
        let on=false;
        try{on=!!localStorage.getItem('favorito:'+p.name)}catch{}
        b.setAttribute('aria-pressed',String(on));
        b.title=on?'Quitar de favoritos':'Guardar en favoritos';
        b.setAttribute('aria-label',b.title+' · '+p.name);
    }
    const sync=()=>document.querySelectorAll('[data-favorite]').forEach(setHeart);
    document.addEventListener('favoritos-cambiados',sync);
    window.addEventListener('storage',sync);
    window.addEventListener('pageshow',sync);
    function picture(p,eager=false){
        const img=makeImage(p.img,p.alt||p.name);
        img.width=p.width;
        img.height=p.height;
        if(eager)img.loading='eager';
        if(!p.number)return img;
        const wrap=el('span',undefined,'mc-book');
        const flip=el('span',undefined,'mc-flip');
        const back=makeImage(p.alternate,'Contraportada de '+p.name);
        back.width=p.width;back.height=p.height;
        if(eager)back.loading='eager';
        flip.append(img,back);
        wrap.append(flip);
        return wrap;
    }
    function selector(p,initial,onchange){
        const box=el('div',undefined,'mc-pick');
        box.setAttribute('role','group');
        box.setAttribute('aria-label',p.option+' de '+p.name);
        function choose(v){
            for(const b of box.children)b.setAttribute('aria-pressed',String(b.value===v));
            onchange(v);
        }
        for(const v of p.variants){
            const b=button(v,()=>choose(v),'mc-choice');
            b.value=v;
            b.setAttribute('aria-pressed',String(initial===v));
            box.append(b);
        }
        return box;
    }
    function stepper(initial,name,onchange){
        const box=el('div',undefined,'mc-stepper');
        const number=el('input');
        number.type='number';number.min=1;number.max=99;number.step=1;number.value=initial;
        number.inputMode='numeric';
        number.setAttribute('aria-label','Cantidad de '+name);
        const update=(v,notify=true)=>{
            const q=Math.min(99,Math.max(1,Math.trunc(Number(v))||1));
            number.value=q;down.disabled=q<=1;up.disabled=q>=99;
            if(notify && q!==initial){initial=q;onchange(q);}
        };
        const down=iconButton('minus','Reducir cantidad de '+name,()=>update(initial-1));
        const up=iconButton('plus','Aumentar cantidad de '+name,()=>update(initial+1));
        number.onchange=()=>update(number.value);
        number.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();number.blur();}};
        box.append(down,number,up);
        update(initial,false);
        return box;
    }
    function card(p){
        const article=el('article',undefined,'mc-card');
        article.dataset.shop=p.id;
        const photo=link(url(p),undefined,'mc-photo'+(p.number?' mc-cover':''));
        photo.setAttribute('aria-label','Ver detalle de '+p.name);
        photo.append(picture(p));
        const label=el('div',p.number?'Volumen '+p.roman:cityName(p)+' · '+p.category,'mc-overline');
        const title=el('h3');
        title.append(link(url(p),p.name));
        const row=el('div',undefined,'mc-card-bottom');
        let variant=p.variants[0];
        const cost=el('span',money(price(p,variant)),'mc-price');
        if(p.number)cost.prepend(el('small','Desde '));
        let choice;
        const quick=iconButton('add','Añadir '+p.name+' al carrito',()=>{
            if(p.variants.length===1)return LHDD.cart.add(p,variant,1);
            if(!choice.hidden){close();return;}
            document.querySelectorAll('.mc-options:not([hidden])').forEach(panel=>panel.close());
            choice.hidden=false;
            quick.setAttribute('aria-expanded','true');
            choice.querySelector('[aria-pressed=true]').focus({preventScroll:true});
        },'mc-bag');
        function close(){
            choice.hidden=true;
            quick.setAttribute('aria-expanded','false');
        }
        row.append(cost,quick);
        article.append(photo,favorite(p),label,title,row);
        if(p.variants.length>1){
            choice=el('div',undefined,'mc-options');
            choice.close=close;
            close();
            const btn=button('',()=>{
                close();
                quick.focus({preventScroll:true});
                LHDD.cart.add(p,variant,1);
            },'mc-gold');
            const change=v=>{variant=v;btn.textContent='Añadir · '+money(price(p,v));};
            change(variant);
            choice.append(el('strong',p.option),iconButton('close','Cerrar opciones',()=>{close();quick.focus()}),selector(p,variant,change),btn);
            choice.onkeydown=e=>{if(e.key==='Escape'){close();quick.focus();}};
            article.append(choice);
        }
        return article;
    }
    document.addEventListener('click',e=>{
        document.querySelectorAll('.mc-options:not([hidden])').forEach(panel=>{
            if(!panel.contains(e.target) && !e.target.closest('.mc-bag'))panel.close();
        });
    });
    window.LHDD.market={all,byId,novels,cityName,money,price,url,icon,iconButton,link,favorite,picture,selector,stepper,card};
})();
