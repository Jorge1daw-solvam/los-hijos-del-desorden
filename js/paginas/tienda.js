(() => {
    const {el,button,market:{all,novels,price,card,icon}}=LHDD;
    const fold=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
    for(const root of document.querySelectorAll('[data-catalogo="productos"]')){
        const global=root.dataset.ciudad==='todas';
        root.className='mc-store';
        const products=global
            ? [...novels,...all.filter(p=>!p.number)]
            : [...all.filter(p=>p.city===root.dataset.ciudad),...all.filter(p=>p.city==='ambas')];
        const controls=el('div',undefined,'mc-filters');
        const tabs=el('div',undefined,'mc-categories');
        const panel=el('div',undefined,'mc-tools');
        const list=el('div',undefined,'mc-list');
        const filters=global?new URLSearchParams(location.search):new URLSearchParams();
        const select=(name,opts,key)=>{
            const lab=el('label',undefined,'mc-select');
            const s=el('select');
            s.setAttribute('aria-label',name);
            for(const [v,t] of opts)s.add(new Option(t,v));
            if(opts.some(([v])=>v===filters.get(key)))s.value=filters.get(key);
            s.onchange=()=>render();
            lab.append(s,icon('down'));
            panel.append(lab);
            return s;
        };
        const search=el('label',undefined,'mc-search');
        const input=el('input');
        input.type='search';input.placeholder='Buscar artículos';input.setAttribute('aria-label','Buscar artículos');
        input.value=filters.get('q')||'';
        input.oninput=()=>render();
        search.append(icon('search'),input);
        panel.append(search);
        const city=global?select('Filtrar por ciudad',[['','Ambas ciudades'],['celesta','Celesta'],['hollin','Nárveth']],'ciudad'):null;
        const sort=select('Ordenar productos',[['','Destacados'],['min','Menor precio'],['max','Mayor precio'],['az','Nombre A–Z']],'orden');
        const count=el('span',undefined,'mc-count');
        count.setAttribute('role','status');
        const allCats=['Todo','Libros','Ropa','Accesorios','Papelería','Coleccionismo','Hogar'];
        let category=allCats.includes(filters.get('categoria'))?filters.get('categoria'):'Todo';
        for(const cat of allCats){
            const b=button(cat,()=>{category=cat;render();},'mc-cat');
            tabs.append(b);
        }
        controls.append(tabs,panel);
        panel.append(count);
        root.append(controls,list);
        function render(){
            for(const b of tabs.children)b.setAttribute('aria-pressed',String(category===b.textContent));
            const q=fold(input.value.trim());
            const items=products.filter(p=>
                (category==='Todo'||p.category===category)&&
                (!city?.value||city.value===p.city||p.city==='ambas')&&
                fold([p.name,p.category,p.description,p.characters].join(' ')).includes(q));
            if(sort.value==='min')items.sort((a,b)=>price(a)-price(b));
            if(sort.value==='max')items.sort((a,b)=>price(b)-price(a));
            if(sort.value==='az')items.sort((a,b)=>a.name.localeCompare(b.name,'es'));
            count.textContent=items.length+(items.length===1?' artículo':' artículos');
            list.replaceChildren(...items.map(card));
            if(!items.length){
                const empty=el('div',undefined,'mc-missing');
                empty.append(el('h3','No hay artículos con estos filtros'),button('Ver todo',()=>{
                    category='Todo';input.value='';if(city)city.value='';sort.value='';render();input.focus();
                },'mc-gold'));
                list.append(empty);
            }
            if(global){
                const u=new URL(location.href);
                for(const [key,value] of Object.entries({categoria:category==='Todo'?'':category,ciudad:city.value,orden:sort.value,q:input.value})){
                    if(value)u.searchParams.set(key,value);else u.searchParams.delete(key);
                }
                history.replaceState(null,'',u);
            }
        }
        render();
    }
})();
