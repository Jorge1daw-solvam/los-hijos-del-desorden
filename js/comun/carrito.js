// Un solo carrito para toda la web. El almacenamiento conserva el formato original {i,v,q}.
// Los importes se calculan siempre en céntimos a partir del catálogo actual.
(() => {
    'use strict';
    const {el,button,market:{byId,url,link,icon,iconButton,stepper,money,price}}=LHDD;
    const key='lhdd-cart', ordersKey='lhdd-pedidos';
    const freeAt=5000;
    const deliveries=[
        {name:'Envío estándar',time:'3–5 días laborables',fee:395,icon:'box'},
        {name:'Dirigible exprés',time:'1–2 días laborables',fee:695,icon:'air'},
        {name:'Recogida en el mercado',time:'A partir de mañana',fee:0,icon:'pin'}
    ];
    const points=['Celesta · Puerto aéreo','Nárveth · Mercado de chatarra'];
    const header=document.querySelector('#header-cart');
    const bag=el('dialog',undefined,'mc-drawer');
    bag.id='carrito';
    bag.setAttribute('aria-labelledby','titulo-carrito');
    header.setAttribute('aria-haspopup','dialog');
    header.setAttribute('aria-controls',bag.id);
    header.setAttribute('aria-expanded','false');
    document.body.append(bag);
    const top=el('header',undefined,'mc-head');
    const title=el('h2');
    title.id='titulo-carrito';
    const badge=el('span',undefined,'mc-units');
    const exit=iconButton('close','Cerrar carrito',close,'mc-exit');
    exit.autofocus=true;
    top.append(icon('bag'),title,badge,exit);
    const status=el('div',undefined,'mc-status');
    status.setAttribute('role','status');
    const progress=el('div',undefined,'mc-progress');
    const scroll=el('div',undefined,'mc-scroll');
    const footer=el('div',undefined,'mc-foot');
    const warning=el('div',undefined,'mc-warning');
    warning.setAttribute('role','alert');
    bag.append(top,warning,status,progress,scroll,footer);
    let cart=[],persistent=true,undo=null,step='bag',method=0,point=0,receipt=null;
    const count=()=>cart.reduce((n,x)=>n+x.q,0);
    const cost=x=>price(byId(x.i),x.v)*x.q;
    const subtotal=()=>cart.reduce((n,x)=>n+cost(x),0);
    const shipping=(m=method)=>m===0 && subtotal()>=freeAt ? 0 : deliveries[m].fee;
    const rate=v=>v?money(v):'Gratis';
    const same=(a,b)=>a.i===b.i&&a.v===b.v;
    const find=x=>cart.find(row=>same(row,x));
    function noStorage(){
        persistent=false;
        warning.textContent='El navegador ha bloqueado el guardado. La cesta solo se conserva en esta página.';
    }
    function read(){
        if(!persistent)return;
        let items=[];
        try{items=JSON.parse(localStorage.getItem(key)||'[]');}
        catch(error){if(!(error instanceof SyntaxError)){noStorage();return;}}
        cart=[];
        if(!Array.isArray(items))return;
        for(const x of items){
            const p=byId(x?.i);
            if(!p||!p.variants.includes(x.v)||!Number.isInteger(x.q)||x.q<1||x.q>99)continue;
            const prev=find(x);
            if(prev)prev.q=Math.min(99,prev.q+x.q);
            else cart.push({i:p.id,v:x.v,q:x.q});
        }
    }
    function counter(){
        const n=count();
        const b=header.querySelector('span');
        b.hidden=!n;b.textContent=n;
        header.setAttribute('aria-label','Carrito ('+n+')');
        badge.textContent=n;
        badge.hidden=step!=='bag'||!n;
    }
    function save(){
        try{localStorage.setItem(key,JSON.stringify(cart));}catch{noStorage();}
        counter();
    }
    function reset(){
        undo=null;method=0;point=0;step='bag';receipt=null;
    }
    function show(){
        if(!bag.open){
            bag.showModal();
            bag.scrollTop=0;
            header.setAttribute('aria-expanded','true');
            exit.focus({preventScroll:true});
        }
    }
    function close(){bag.close();}
    bag.addEventListener('close',()=>{
        header.setAttribute('aria-expanded','false');
        reset();
    });
    bag.addEventListener('click',e=>{
        if(e.target===bag&&e.clientX<bag.getBoundingClientRect().left)close();
    });
    function notice(message,action){
        status.replaceChildren();
        if(!message)return;
        status.append(icon(action?'remove':'check'),el('span',message));
        if(action)status.append(button('Deshacer',action,'mc-text'));
    }
    function open(){
        read();reset();render();show();
    }
    function add(p,v,q){
        if(!p||!p.variants.includes(v)||!Number.isInteger(q)||q<1||q>99)return;
        read();reset();
        const x={i:p.id,v,q};
        const prev=find(x);
        const wanted=(prev?.q||0)+q;
        x.q=Math.min(99,wanted);
        cart=[x,...cart.filter(row=>!same(x,row))];
        save();
        render(wanted>99?'Has alcanzado el límite de 99 unidades.':q===1?'Artículo añadido al carrito':q+' unidades añadidas al carrito');
        show();
    }
    window.LHDD.cart={open,add,freeAt};
    header.onclick=open;
    function totals(){
        const s=subtotal(),fee=shipping();
        return {s,fee,total:s+fee};
    }
    function progressBar(){
        const value=subtotal();
        progress.hidden=!cart.length||step!=='bag';
        if(progress.hidden)return;
        const lastWidth=progress.querySelector('.mc-track span')?.style.width;
        const text=el('p');
        if(value>=freeAt)text.append(el('strong','¡Envío estándar gratis!'));
        else text.append('Te faltan ',el('strong',money(freeAt-value)),' para el envío gratis');
        const track=el('div',undefined,'mc-track');
        const fill=el('span');
        fill.style.width=Math.min(100,100*value/freeAt)+'%';
        if(lastWidth&&bag.open)fill.style.setProperty('--last',lastWidth);
        track.append(fill);
        progress.replaceChildren(icon('air'),text,track);
    }
    function pair(label,value,cls=''){
        const row=el('div',undefined,'mc-pair '+cls);
        row.append(el('span',label),el('strong',value));
        return row;
    }
    function totalRows({s,fee,total},label){
        const div=el('div',undefined,'mc-bill');
        div.setAttribute('aria-live','polite');
        const due=pair('Total',money(total),'mc-total');
        due.querySelector('span').append(el('small','IVA incluido'));
        div.append(pair('Subtotal',money(s)),pair(label,rate(fee)),due);
        return div;
    }
    function footerTotals(){
        const label=step==='bag'?'Envío estándar':deliveries[method].name;
        const btn=step==='bag'?button('Tramitar pedido',()=>{step='delivery';undo=null;render();exit.focus();},'mc-gold'):
            button('Confirmar pedido de prueba',confirmOrder,'mc-gold');
        btn.prepend(icon(step==='bag'?'lock':'check'));
        const back=step==='bag'?button('Seguir comprando',close,'mc-text'):button('Volver al carrito',()=>{step='bag';method=0;render();exit.focus();},'mc-text');
        footer.replaceChildren(totalRows(totals(),label),btn,back);
    }
    function changeQty(x,q,row){
        x.q=q;save();progressBar();
        row.querySelector('.mc-line-price').textContent=money(cost(x));
        footer.querySelector('.mc-bill').replaceWith(totalRows(totals(),'Envío estándar'));
        undo=null;
        if(status.hasChildNodes())notice('Cantidad actualizada');
    }
    function remove(x){
        const before=scroll.scrollTop;
        undo={x,index:cart.indexOf(x)};
        cart.splice(undo.index,1);
        save();render();
        scroll.scrollTop=before;
        notice('Artículo eliminado',()=>{
            if(!undo)return;
            cart.splice(undo.index,0,undo.x);
            undo=null;save();render('Artículo recuperado');
            scroll.scrollTop=before;exit.focus({preventScroll:true});
        });
        status.querySelector('button').focus({preventScroll:true});
    }
    function changeOption(x,v){
        const y=find({i:x.i,v});
        const pos=scroll.scrollTop;
        let message='Opción actualizada';
        if(y&&x!==y){
            if(x.q+y.q>99)message='No se pueden combinar más de 99 unidades.';
            else {
                y.q+=x.q;
                cart.splice(cart.indexOf(x),1);
                message='Unidades agrupadas en la misma opción';
            }
        }else x.v=v;
        undo=null;
        save();render(message);
        scroll.scrollTop=pos;
        const idx=cart.indexOf(cart.includes(x)?x:y);
        scroll.children[idx]?.querySelector('select')?.focus({preventScroll:true});
    }
    function productRow(x){
        const p=byId(x.i);
        const row=el('article',undefined,'mc-line');
        const pic=link(url(p,x.v),undefined,'mc-mini'+(p.number?' novel':''));
        pic.setAttribute('aria-label','Ver '+p.name);
        const img=el('img');img.src=p.img;img.alt='';
        pic.append(img);
        const copy=el('div',undefined,'mc-copy');
        const name=link(url(p,x.v),p.name,'mc-line-name');
        const amount=el('strong',money(cost(x)),'mc-line-price');
        const variant=el('div',undefined,'mc-line-variant');
        if(p.variants.length>1){
            const label=el('label',p.option);
            const select=el('select');
            for(const v of p.variants)select.add(new Option(v,v));
            select.value=x.v;
            select.setAttribute('aria-label',p.option+' de '+p.name);
            select.onchange=()=>changeOption(x,select.value);
            label.append(select,icon('down'));
            variant.append(label);
        }else variant.textContent=x.v;
        const controls=el('div',undefined,'mc-line-controls');
        controls.append(stepper(x.q,p.name,q=>changeQty(x,q,row)),iconButton('remove','Eliminar '+p.name,()=>remove(x),'mc-trash'));
        copy.append(name,amount,variant,controls);
        row.append(pic,copy);
        return row;
    }
    function empty(){
        const panel=el('div',undefined,'mc-empty');
        const mark=el('img');mark.src='assets/identidad/brujula.svg';mark.alt='';
        panel.append(mark,el('h3','Tu carrito está vacío'),el('p','Elige tu próxima lectura o lleva contigo un recuerdo de las dos ciudades.'),link('tienda.html','Explorar la tienda','mc-gold'),link('saga.html#books','Ver los libros','mc-text'));
        scroll.append(panel);
    }
    function review(){
        const lead=el('section',undefined,'mc-checkout');
        lead.append(el('h3','Método de entrega'));
        const options=el('fieldset');
        options.setAttribute('aria-label','Método de entrega');
        deliveries.forEach((service,i)=>{
            const label=el('label',undefined,'mc-service');
            const r=el('input');r.type='radio';r.name='entrega';r.checked=i===method;
            const desc=el('span',service.name);
            desc.append(el('small',service.time));
            label.append(r,icon(service.icon),desc,el('b',rate(shipping(i))));
            r.onchange=()=>{
                method=i;
                const prev=scroll.scrollTop;
                render();
                scroll.querySelector('input:checked').focus({preventScroll:true});
                scroll.scrollTop=prev;
            };
            options.append(label);
        });
        lead.append(options);
        if(method===2){
            const label=el('label','Punto de recogida','mc-point');
            const sel=el('select');
            points.forEach((item,i)=>sel.add(new Option(item,i)));
            sel.value=point;sel.onchange=()=>point=Number(sel.value);
            label.append(sel);
            lead.append(label);
        }
        lead.append(el('h3','Resumen del pedido'));
        for(const x of cart){
            const p=byId(x.i);
            lead.append(pair(x.q+' × '+p.name+' · '+x.v,money(cost(x))));
        }
        const note=el('p','Compra de prueba. No se realizará ningún cobro ni envío.','mc-demo');
        note.prepend(icon('lock'));
        lead.append(note);
        scroll.append(lead);
    }
    function orders(){
        try{
            const data=JSON.parse(localStorage.getItem(ordersKey)||'[]');
            return Array.isArray(data)?data.filter(x=>x&&typeof x.code==='string'&&Array.isArray(x.lines)&&Number.isSafeInteger(x.total)&&Number.isSafeInteger(x.fee)&&Number.isSafeInteger(x.s)&&x.lines.every(l=>l&&typeof l.label==='string'&&Number.isSafeInteger(l.amount))):[];
        }catch{return [];}
    }
    function ticket(o){
        const box=el('div',undefined,'mc-ticket');
        box.append(el('strong',o.code),el('small',o.date));
        for(const line of o.lines)box.append(pair(line.label,money(line.amount)));
        box.append(totalRows(o,o.delivery));
        return box;
    }
    function historyList(){
        const target=document.querySelector('#mis-pedidos');
        if(!target)return;
        const list=orders();
        target.replaceChildren();
        if(!list.length)target.append(el('p','Aquí aparecerán tus pedidos de prueba.'));
        for(const item of list){
            const details=el('details',undefined,'mc-old');
            const label=el('summary');
            label.append(icon('receipt'),el('span',item.code+' · '+item.date),el('b',money(item.total)),icon('down'));
            details.append(label,ticket(item));
            target.append(details);
        }
    }
    function confirmOrder(){
        if(step!=='delivery'||!cart.length)return;
        const expected=JSON.stringify(cart);
        read();
        if(expected!==JSON.stringify(cart)){
            reset();render('El carrito ha cambiado. Revisa los artículos.');return;
        }
        const code='LH-'+crypto.getRandomValues(new Uint32Array(1))[0].toString(36).toUpperCase().padStart(6,'0');
        const date=new Date().toLocaleDateString('es-ES',{day:'numeric',month:'short',year:'numeric'});
        const delivery=method===2?points[point]:deliveries[method].name;
        const lines=cart.map(x=>({label:x.q+' × '+byId(x.i).name+' · '+x.v,amount:cost(x)}));
        receipt={code,date,delivery,lines,...totals()};
        let saved=false;
        try{
            localStorage.setItem(ordersKey,JSON.stringify([receipt,...orders()].slice(0,20)));
            saved=true;
        }catch{}
        step='done';
        cart=[];save();render();exit.focus();historyList();
        if(!saved)warning.textContent='No se pudo guardar el recibo en este navegador.';
    }
    function render(message){
        counter();
        notice(message);
        progressBar();
        title.textContent={bag:'Tu carrito',delivery:'Tramitar pedido',done:'Pedido de prueba'}[step];
        scroll.replaceChildren();
        scroll.scrollTop=0;
        bag.scrollTop=0;
        footer.replaceChildren();
        if(step==='done'){
            const block=el('div',undefined,'mc-done');
            block.append(icon('check'),el('h3','Pedido registrado'),el('p','Simulación finalizada sin cobros ni envíos.'),ticket(receipt));
            scroll.append(block);
            footer.append(link('perfil.html#pedidos','Ver mis pedidos','mc-gold'),button('Seguir explorando',close,'mc-text'));
            return;
        }
        if(!cart.length){empty();return;}
        if(step==='delivery')review();
        else scroll.append(...cart.map(productRow));
        footerTotals();
    }
    function sync(){
        const previous=JSON.stringify(cart);
        read();
        if(bag.open&&previous!==JSON.stringify(cart)){
            reset();render('Carrito actualizado en otra pestaña');
        }
        counter();historyList();
    }
    window.addEventListener('storage',e=>{if([key,ordersKey,null].includes(e.key))sync();});
    window.addEventListener('pageshow',sync);
    sync();
})();
