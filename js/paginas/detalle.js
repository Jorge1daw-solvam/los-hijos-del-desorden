(() => {
    'use strict';
    const {el,button,market:{all,byId,cityName,money,price,url,icon,iconButton,link,favorite,selector,stepper,card}}=window.LHDD;
    const params=new URLSearchParams(location.search);
    const p=all.find(p=>p.slug===params.get('producto'));
    const root=document.querySelector('#ficha');
    if(!p){
        const err=el('div',undefined,'mc-missing');
        err.append(el('h1','No encontramos ese artículo'),link('tienda.html','Volver a la tienda','mc-gold'));
        root.append(err);
        return;
    }
    const novel=!!p.number;
    document.title=p.name+' · Los Hijos del Desorden';
    document.querySelector('meta[name=description]').content=p.description;
    root.className='mc-detail';
    root.dataset.product=p.slug;
    root.dataset.city=p.city==='ambas'?(p.number===1?'celesta':'hollin'):p.city;
    let variant=p.variants.includes(params.get('opcion'))?params.get('opcion'):p.variants[0];
    let qty=1;
    const area=el('div',undefined,'mh');
    const crumb=el('nav',undefined,'mc-crumb');
    crumb.setAttribute('aria-label','Ruta de navegación');
    crumb.append(link('tienda.html','Tienda'),el('i'),link('tienda.html?categoria='+encodeURIComponent(p.category),p.category),el('i'),el('span',p.name));
    const columns=el('article',undefined,'mc-detail-grid');
    const gallery=el('div',undefined,'mc-gallery'+(novel?' novel':''));
    const images=[{src:p.img,title:novel?'Portada de '+p.name:p.name+(p.alternate?' · espalda':'')}];
    if(p.alternate)images.push({src:p.alternate,title:novel?'Contraportada de '+p.name:p.name+' · frontal'});
    let current=0;
    const frame=button('',()=>LHDD.openImage(images[current],images),'mc-frame');
    const zoom=el('span',undefined,'mc-zoom');
    zoom.append(icon('zoom'));
    const art=el('img');
    art.width=p.width;art.height=p.height;art.fetchPriority='high';
    frame.append(art,zoom);
    gallery.append(frame);
    const thumbs=el('div',undefined,'mc-thumbs');
    function display(i){
        current=i;
        art.src=images[i].src;
        art.alt=images[i].title;
        frame.setAttribute('aria-label','Ampliar '+art.alt);
        [...thumbs.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
    }
    if(images.length>1){
        images.forEach((image,i)=>{
            const b=button('',()=>display(i),'mc-thumb');
            const preview=el('img');preview.alt='';preview.src=image.src;
            b.append(preview,el('span',(novel?['Portada','Contraportada']:['Espalda','Frontal'])[i]));
            thumbs.append(b);
        });
        gallery.append(thumbs);
    }
    display(0);
    const info=el('div',undefined,'mc-info');
    const name=el('h1',p.name);
    const eyebrow=el('div',novel?'Los Hijos del Desorden · Libro '+p.roman:cityName(p)+' · '+p.category,'mc-overline');
    const cost=el('div',undefined,'mc-detail-price');
    const amount=el('strong');amount.setAttribute('aria-live','polite');
    cost.append(amount,el('small','IVA incluido'));
    info.append(eyebrow,name,cost,el('p',p.detail,'mc-synopsis'));
    if(novel){
        const read=link('saga.html?libro='+p.number+'#v2-reader',undefined,'mc-read');
        read.append(icon('book'),'Leer fragmento');
        info.append(read);
    }
    const opts=el('div',undefined,'mc-variants');
    opts.append(el('div',p.option,'mc-label'));
    if(p.variants.length>1)opts.append(selector(p,variant,v=>{
        variant=v;update();
        const u=new URL(location.href);
        u.searchParams.set('opcion',v);
        history.replaceState(null,'',u);
    }));
    else opts.append(el('span',variant,'mc-only'));
    const buy=el('div',undefined,'mc-buy');
    const add=button('',()=>LHDD.cart.add(p,variant,qty),'mc-gold');
    const addText=el('span');
    add.append(icon('bag'),addText);
    buy.append(stepper(qty,p.name,q=>{qty=q;update()}),add,favorite(p));
    function update(){
        amount.textContent=money(price(p,variant));
        addText.textContent='Añadir al carrito'+(qty>1?' · '+money(price(p,variant)*qty):'');
    }
    update();
    const shipping=el('div',undefined,'mc-delivery');
    shipping.append(icon('box'),el('span','Envío estándar gratis a partir de '+money(LHDD.cart.freeAt)));
    info.append(opts,buy,shipping);
    const details=el('details',undefined,'mc-facts');
    const sum=el('summary',novel?'Ficha del libro':'Detalles del artículo');
    sum.append(icon('down'));
    const list=el('dl');
    for(const [key,value] of (novel?
        [['Saga','Los Hijos del Desorden'],['Volumen',p.roman+' de IV'],['En portada',p.characters],['Género','Fantasía juvenil steampunk'],['Idioma','Español']]:
        [['Colección',cityName(p)],['Categoría',p.category],[p.option,p.variants.join(' · ')],['Referencia','LHDD-'+String(p.id+1).padStart(3,'0')]])){
        list.append(el('dt',key),el('dd',value));
    }
    details.append(sum,list);
    info.append(details);
    columns.append(gallery,info);
    area.append(crumb,columns);
    const related=el('section',undefined,'mc-related');
    related.append(el('h2',novel?'Completa la saga':'También te puede gustar'));
    const row=el('div',undefined,'mc-list');
    const picks=novel?[...all.filter(x=>x.number&&x!==p),byId(8)]:
        all.filter(x=>x!==p).sort((a,b)=>score(b)-score(a)).slice(0,4);
    function score(item){return (item.category===p.category?3:0)+(item.city===p.city?2:0)+(item.number?1:0);}
    row.append(...picks.map(card));
    related.append(row);
    area.append(related);
    root.append(area);
})();
