/* =========================================================
   TuBrillo · Accesibilidad
   - Crea el botón (abajo a la izquierda) y el panel de opciones.
   - Las opciones se guardan en el navegador del visitante.
   - Por defecto TODO está desactivado: la web se ve como siempre.
   - Va después de i18n.js y antes de main.js.
   ========================================================= */
(function () {
    const CLAVE = 'tubrillo-accesibilidad';
    const T = (clave) => (window.i18n ? window.i18n.t(clave) : clave);

    // Modos opcionales → clase que se pone en <html>
    const MODOS = {
        contraste: 'acc-contrast',
        daltonismo: 'acc-daltonic',
        legible: 'acc-readable',
        enlaces: 'acc-links',
        animaciones: 'acc-nomotion'
    };
    const ETIQUETAS = {
        contraste: 'acc.contrast',
        daltonismo: 'acc.daltonic',
        legible: 'acc.readable',
        enlaces: 'acc.links',
        animaciones: 'acc.motion'
    };

    /* ---------- Guardar / cargar ajustes ---------- */
    function cargar() {
        try {
            return Object.assign({ tamano: 0 }, JSON.parse(localStorage.getItem(CLAVE)) || {});
        } catch (e) {
            return { tamano: 0 };
        }
    }
    function guardar() {
        try { localStorage.setItem(CLAVE, JSON.stringify(ajustes)); } catch (e) {}
    }

    let ajustes = cargar();

    function aplicar() {
        const html = document.documentElement;
        html.classList.remove('acc-size-1', 'acc-size-2');
        if (ajustes.tamano > 0) html.classList.add('acc-size-' + ajustes.tamano);
        Object.keys(MODOS).forEach(modo => {
            html.classList.toggle(MODOS[modo], !!ajustes[modo]);
        });
    }
    // Lo antes posible y sin transiciones, para que la página no "parpadee" al cargar
    document.documentElement.classList.add('acc-cargando');
    aplicar();
    requestAnimationFrame(() => requestAnimationFrame(() => {
        document.documentElement.classList.remove('acc-cargando');
    }));

    /* ---------- Mejoras para lector de pantalla y teclado (siempre) ---------- */

    // Los iconos son decorativos: que el lector de pantalla no los lea
    document.querySelectorAll('i[class*="fa-"]').forEach(i => i.setAttribute('aria-hidden', 'true'));

    // Destino del enlace "Saltar al contenido": la primera sección de la página
    const principal = document.querySelector('body > section');
    if (principal) {
        if (!principal.id) principal.id = 'contenido';
        principal.setAttribute('tabindex', '-1');
    }

    // Menú móvil: decir si está abierto o cerrado
    const menuBtn = document.querySelector('.menu-toggle');
    const menu = document.querySelector('.nav-links');
    if (menuBtn && menu) {
        menuBtn.setAttribute('aria-expanded', 'false');
        new MutationObserver(() => {
            menuBtn.setAttribute('aria-expanded', menu.classList.contains('active'));
        }).observe(menu, { attributes: true, attributeFilter: ['class'] });
    }

    // Carrito: al abrirse, el foco va dentro; al cerrarse, vuelve al botón. Escape lo cierra.
    const carrito = document.getElementById('cartSidebar');
    const carritoBtn = document.getElementById('cartBtn');
    const carritoCerrar = document.getElementById('closeCart');
    if (carrito) {
        carrito.setAttribute('role', 'dialog');
        carrito.setAttribute('aria-labelledby', 'cartTitle');
        const titulo = carrito.querySelector('h3');
        if (titulo && !titulo.id) titulo.id = 'cartTitle';
        let abierto = false;
        new MutationObserver(() => {
            const ahora = carrito.classList.contains('open');
            if (ahora && !abierto && carritoCerrar) carritoCerrar.focus();
            if (!ahora && abierto && carritoBtn) carritoBtn.focus();
            abierto = ahora;
        }).observe(carrito, { attributes: true, attributeFilter: ['class'] });
    }

    /* ---------- Crear botón y panel ---------- */
    const interruptores = Object.keys(MODOS).map(modo => `
        <button type="button" class="acc-switch" role="switch" aria-checked="false" data-modo="${modo}">
            <span data-i18n="${ETIQUETAS[modo]}">${T(ETIQUETAS[modo])}</span>
            <span class="acc-switch-track" aria-hidden="true"><span class="acc-switch-knob"></span></span>
        </button>`).join('');

    const contenedor = document.createElement('div');
    contenedor.innerHTML = `
        <a class="acc-skip" href="#contenido" data-i18n="acc.skip">${T('acc.skip')}</a>

        <button type="button" class="acc-toggle" id="accToggle"
                aria-expanded="false" aria-controls="accPanel"
                aria-label="${T('acc.open')}" data-i18n-aria="acc.open">
            <i class="fas fa-universal-access" aria-hidden="true"></i>
        </button>

        <div class="acc-panel" id="accPanel" role="dialog" aria-labelledby="accTitle" hidden>
            <div class="acc-head">
                <h2 id="accTitle" data-i18n="acc.title">${T('acc.title')}</h2>
                <button type="button" class="acc-close" aria-label="${T('acc.close')}" data-i18n-aria="acc.close">
                    <i class="fas fa-times" aria-hidden="true"></i>
                </button>
            </div>

            <span class="acc-label" id="accSizeLabel" data-i18n="acc.textSize">${T('acc.textSize')}</span>
            <div class="acc-sizes" role="group" aria-labelledby="accSizeLabel">
                <button type="button" data-tamano="0" aria-label="${T('acc.size0')}" data-i18n-aria="acc.size0">A</button>
                <button type="button" data-tamano="1" aria-label="${T('acc.size1')}" data-i18n-aria="acc.size1">A+</button>
                <button type="button" data-tamano="2" aria-label="${T('acc.size2')}" data-i18n-aria="acc.size2">A++</button>
            </div>

            ${interruptores}

            <div class="acc-actions">
                <button type="button" class="acc-read" aria-describedby="accReadHelp">
                    <i class="fas fa-volume-up" aria-hidden="true"></i>
                    <span data-i18n="acc.read">${T('acc.read')}</span>
                </button>
                <p class="acc-help" id="accReadHelp" data-i18n="acc.readHelp">${T('acc.readHelp')}</p>
                <button type="button" class="acc-reset">
                    <i class="fas fa-undo" aria-hidden="true"></i>
                    <span data-i18n="acc.reset">${T('acc.reset')}</span>
                </button>
            </div>
        </div>`;

    // Al principio del <body>: así es lo primero que encuentra quien navega con teclado
    document.body.prepend(...contenedor.children);

    const boton = document.getElementById('accToggle');
    const panel = document.getElementById('accPanel');

    function pintarEstado() {
        panel.querySelectorAll('[data-tamano]').forEach(b => {
            b.setAttribute('aria-pressed', Number(b.dataset.tamano) === ajustes.tamano);
        });
        panel.querySelectorAll('.acc-switch').forEach(b => {
            b.setAttribute('aria-checked', !!ajustes[b.dataset.modo]);
        });
    }
    pintarEstado();

    /* ---------- Abrir / cerrar panel ---------- */
    function abrir() {
        panel.hidden = false;
        boton.setAttribute('aria-expanded', 'true');
        panel.querySelector('.acc-close').focus();
    }
    function cerrar(devolverFoco) {
        panel.hidden = true;
        boton.setAttribute('aria-expanded', 'false');
        if (devolverFoco) boton.focus();
    }

    boton.addEventListener('click', () => (panel.hidden ? abrir() : cerrar(false)));
    panel.querySelector('.acc-close').addEventListener('click', () => cerrar(true));

    document.addEventListener('keydown', e => {
        if (e.key !== 'Escape') return;
        if (!panel.hidden) cerrar(true);
        else if (carrito && carrito.classList.contains('open') && carritoCerrar) carritoCerrar.click();
    });
    document.addEventListener('click', e => {
        if (!panel.hidden && !panel.contains(e.target) && !boton.contains(e.target)) cerrar(false);
    });

    /* ---------- Opciones ---------- */
    panel.addEventListener('click', e => {
        const tam = e.target.closest('[data-tamano]');
        const sw = e.target.closest('.acc-switch');

        if (tam) {
            ajustes.tamano = Number(tam.dataset.tamano);
        } else if (sw) {
            const modo = sw.dataset.modo;
            ajustes[modo] = !ajustes[modo];
            // Alto contraste y daltonismo cambian los mismos colores: solo uno a la vez
            if (ajustes[modo] && modo === 'contraste') ajustes.daltonismo = false;
            if (ajustes[modo] && modo === 'daltonismo') ajustes.contraste = false;
        } else if (e.target.closest('.acc-reset')) {
            ajustes = { tamano: 0 };
            pararLectura();
        } else {
            return;
        }
        aplicar();
        guardar();
        pintarEstado();
    });

    /* ---------- Leer en voz alta ---------- */
    const lectorBtn = panel.querySelector('.acc-read');
    const lectorTxt = lectorBtn.querySelector('span');
    let leyendo = false;

    function ponerTextoLector(clave) {
        lectorTxt.dataset.i18n = clave; // así se traduce bien si cambia el idioma
        lectorTxt.textContent = T(clave);
    }

    function pararLectura() {
        if ('speechSynthesis' in window) speechSynthesis.cancel();
        leyendo = false;
        ponerTextoLector('acc.read');
    }

    function leer() {
        if (!('speechSynthesis' in window)) {
            alert(T('acc.noVoice'));
            return;
        }
        const seleccion = String(window.getSelection() || '').trim();
        const texto = seleccion || [...document.querySelectorAll('body > section')]
            .map(s => s.innerText).join('\n');

        // Se lee por frases: los textos muy largos se cortan en algunos navegadores
        const frases = texto.split(/(?<=[.!?。！？\n])\s*/).filter(f => f.trim());
        const idioma = document.documentElement.lang || 'es';

        speechSynthesis.cancel();
        leyendo = true;
        ponerTextoLector('acc.stop');

        frases.forEach((frase, i) => {
            const voz = new SpeechSynthesisUtterance(frase);
            voz.lang = idioma;
            if (i === frases.length - 1) voz.onend = pararLectura;
            speechSynthesis.speak(voz);
        });
    }

    lectorBtn.addEventListener('click', () => (leyendo ? pararLectura() : leer()));

    // Al cambiar de idioma se corta la lectura (seguiría en el idioma anterior)
    document.addEventListener('idiomacambiado', () => { if (leyendo) pararLectura(); });
    window.addEventListener('beforeunload', pararLectura);
})();
