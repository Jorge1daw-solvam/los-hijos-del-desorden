// Cada favorito lleva a su ficha incluso si cambia de sección.
(() => {
    const {el,button,market:{all,link,url,price,money}}=LHDD;
    const target=document.querySelector('#saved-items');
    if(!target)return;
    function refresh(){
        target.replaceChildren();
        try{
            const keys=Object.keys(localStorage).filter(k=>k.startsWith('favorito:'));
            if(!keys.length)target.textContent='Todavía no tienes favoritos.';
            for(const k of keys){
                const row=el('div',undefined,'mc-saved');
                const name=k.slice(9);
                const p=all.find(p=>p.name===name);
                if(p){
                    const a=link(url(p));
                    const image=el('img');image.src=p.img;image.alt='';
                    a.append(image,el('b',name),el('span',money(price(p))));
                    row.append(a);
                }else row.append(el('span',name));
                row.append(button('Quitar',()=>{
                    localStorage.removeItem(k);
                    refresh();
                },'btn secondary'));
                target.append(row);
            }
        }catch{target.textContent='Almacenamiento no disponible.'}
    }
    document.querySelector('#refresh-saved').onclick=refresh;
    for(const ev of ['pageshow','storage'])window.addEventListener(ev,refresh);
    document.addEventListener('favoritos-cambiados',refresh);
    refresh();
})();
