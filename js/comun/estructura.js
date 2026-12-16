// La misma navegación y la misma rosa de los vientos en todas las páginas.
(() => {
    const svg = (inside, viewBox='0 0 24 24') => '<svg aria-hidden="true" viewBox="'+viewBox+'" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">'+inside+'</svg>';
    const icon = {
        menu: svg('<path d="M3 5h18M3 12h18M3 19h18"/>'),
        down: svg('<path d="m6 9 6 6 6-6"/>'),
        profile: svg('<circle cx="12" cy="8" r="4.3"/><path d="M4 21a8 7 0 0 1 16 0"/>'),
        bag: svg('<path d="M4 7h16l1.5 14h-19zM8 9V6a4 4 0 0 1 8 0v3"/>'),
        sound: svg('<path d="M2 9v6m4-8v10m4-14v18m4-15v12m4-10v8m4-6v4"/>'),
        turn: svg('<path d="M3 7a10.2 10.2 0 0 1 17.3-1L22 9m0-5v5h-5M21 17a10.2 10.2 0 0 1-17.3 1L2 15m5 0H2v5"/>')
    };
    const brand = '<a class="insignia" href="index.html" aria-label="Los Hijos del Desorden · Inicio"><i></i><span>Los Hijos del<b>Desorden</b></span></a>';
    const link = (route, label) => '<a href="'+(route==='inicio'?'index':route)+'.html" data-route="'+route+'">'+label+'</a>';
    const disc = `
      <button id="cityEmblem" class="astrolabio" type="button" aria-label="Girar el emblema y descubrir Nárveth">
        <span class="rueda" aria-hidden="true">
          <img class="fundicion" src="assets/identidad/medallon-dos-ciudades.webp" width="1254" height="1254" alt="" fetchpriority="high">
          <span class="reverso"></span><span class="luz"></span>
          <span class="sello sello-a"></span><span class="sello sello-b"></span>
        </span>
        <span class="eje">${icon.turn}</span>
      </button>`;
    const home = document.body.dataset.page === 'inicio';
    const city = document.body.dataset.mode !== 'neutral';
    document.querySelector('#cabecera-comun').outerHTML = `
      <header class="cabecera">
        <div class="barra">
          ${brand}
          <button type="button" id="abrir-menu" aria-label="Menú principal" aria-controls="menu" aria-expanded="false">${icon.menu}</button>
          <nav id="menu" aria-label="Navegación principal">
            ${link('inicio','Inicio')}
            ${link('saga','Biblioteca')}
            ${link('ciudades','Ciudades')}
            ${link('personajes','Personajes')}
            <details class="desplegar" id="universos">
              <summary>Universo ${icon.down}</summary>
              <div class="sublista">
                ${link('universo','Enciclopedia')}
                ${link('atlas','Atlas')}
                ${link('facciones','Facciones')}
                ${link('galeria','Galería')}
                ${link('periodicos','Periódicos')}
              </div>
            </details>
            ${link('juegos','Juegos')}
            ${link('tienda','Tienda')}
          </nav>
          <div class="accesos">
            <button type="button" class="audio-btn" aria-label="Activar sonido ambiente" title="Activar sonido ambiente" aria-pressed="false">${icon.sound}</button>
            <span class="palo"></span>
            <button type="button" aria-label="Carrito" title="Carrito" id="header-cart">${icon.bag}<span hidden></span></button>
            <details class="desplegar" id="ed-account-menu">
              <summary aria-label="Área personal" title="Área personal">${icon.profile}</summary>
              <div class="sublista">
                <div class="ciudadano"><b id="ed-citizen-name">Ciudadano</b><span id="ed-citizen-level">Nivel 1</span></div>
                <a href="perfil.html">Área personal</a>
                <a href="perfil.html#collection">Favoritos</a>
                <a href="perfil.html#pedidos">Mis pedidos</a>
              </div>
            </details>
          </div>
        </div>
        <nav class="subsecciones" id="${city?'city-subnav':'v4-subnav'}" aria-label="Apartados de la página" hidden></nav>
      </header>`;
    if (home) document.querySelector('#instrumento').insertAdjacentHTML('afterbegin',disc);
    if (city) document.querySelector('.full-city-hero .shell')?.insertAdjacentHTML('beforeend','<div class="instrumento-local">'+disc+'<span>Girar hacia '+(document.body.dataset.mode==='celesta'?'Nárveth':'Celesta')+'</span></div>');
    document.querySelector('#pie-comun').outerHTML = `
    <footer class="ultimo">
      <div>${brand}<nav aria-label="Pie de página">
        <a href="saga.html#books">Libros</a><a href="celesta.html">Celesta</a>
        <a href="narveth.html">Nárveth</a><a href="personajes.html">Personajes</a>
        <a href="atlas.html">Atlas</a><a href="galeria.html">Galería</a><a href="perfil.html">Mi perfil</a>
      </nav><span>© 2026 Los Hijos del Desorden</span></div>
    </footer>`;
})();
