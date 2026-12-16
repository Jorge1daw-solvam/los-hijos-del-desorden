// El giro es visual. El enlace funciona con puntero, teclado y pantallas táctiles.
(() => {
    const {el,market:{novels,link,price,money,url}}=window.LHDD;
    const shelf=document.querySelector('#books .books');
    const isHome=document.body.dataset.page==='inicio';
    const fronts = LHDD.nearViewport(image => {
        image.src = image.dataset.src;
    });
    novels.forEach((p,i)=>{
        const article=el('article',undefined,'book physical-book');
        article.style.setProperty('--binding',['#56331d','#183839','#6d2520','#303c49'][i]);
        const cover=link(url(p),undefined,'physical-stage');
        cover.setAttribute('aria-label','Ver detalle de '+p.name);
        const volume=el('span',undefined,'physical-volume');
        const spine=el('span',undefined,'physical-spine');
        spine.append(el('span',p.name+' · '+p.roman));
        for(const back of [false,true]){
            const face=el('span',undefined,'physical-face physical-'+(back?'back':'front'));
            const im=el('img');
            if (back) {
                // Evitar que el giro muestre una cara vacía en conexiones lentas.
                const reveal = () => {
                    if (im.hasAttribute('src')) return;
                    im.onload = () => cover.classList.add('back-ready');
                    im.src = p.alternate;
                };
                cover.addEventListener('pointerenter', reveal, {once:true});
                cover.addEventListener('focus', reveal, {once:true});
            } else {
                im.dataset.src = p.img;
                fronts.observe(im);
            }
            im.alt=back?'Contraportada de '+p.name:p.alt;
            im.width=p.width;im.height=p.height;
            im.decoding='async';
            im.fetchPriority=back?'low':'auto';
            face.append(im);
            volume.append(face);
        }
        for(const side of ['pages','top','bottom'])volume.append(el('span',undefined,'physical-'+side));
        volume.append(spine);
        cover.append(volume);
        const title=el('h3');
        title.append(link(url(p),p.name));
        const desc=el('p',p.description,'resumen-libro');
        desc.id='book-desc-'+i;
        cover.setAttribute('aria-describedby',desc.id);
        const preview=link('saga.html?libro='+p.number+'#v2-reader','Leer fragmento','leer-libro');
        preview.setAttribute('aria-label','Leer fragmento de '+p.name);
        if (isHome) {
            const cost=link(url(p),'Desde '+money(price(p)),'mc-book-price');
            article.append(cover,title,desc,preview,cost);
        } else {
            const number=el('span','Libro '+p.roman,'numero-libro');
            const details=link(url(p),'Ver detalles','detalle-libro');
            details.setAttribute('aria-label','Ver detalles de '+p.name);
            article.append(cover,number,title,desc,preview,details);
        }
        shelf.append(article);
    });
})();
