/* ============================================================
   BMW PREMIUM SELECTION - OFFLINE
   - Carrusel de fondo con desplazamiento
   - Panel desplegable con 4 títulos + imagen única
   - Formulario de búsqueda
   - Expositores de coches con carrusel de 2 imágenes
   - Parallax (fondo, flechas, dots y barra flotante)
   - Navbar: ocultar al bajar, mostrar al subir
============================================================ */

/* ------------------------------------------------------------
   1. REFERENCIAS AL DOM
------------------------------------------------------------ */
const nav        = document.getElementById('mainNav');
const panel      = document.getElementById('panel');
const backdrop   = document.getElementById('backdrop');
const panelClose = document.getElementById('panelClose');
const panelTitle = document.getElementById('panelTitle');
const itemsList  = document.getElementById('itemsList');
const navLinks   = document.querySelectorAll('nav a[data-seccion]');

const singleImg   = document.getElementById('singleImg');
const singleTitle = document.getElementById('singleTitle');
const singleText  = document.getElementById('singleText');

const bgCarousel  = document.getElementById('bgCarousel');
const bgTrack     = document.getElementById('bgTrack');
const bgSlides    = document.querySelectorAll('.bg-slide');
const bgPrev      = document.getElementById('bgPrev');
const bgNext      = document.getElementById('bgNext');
const bgDots      = document.querySelectorAll('.bg-dot');
let bgIndex       = 0;
let bgAutoplayId  = null;

const searchForm  = document.getElementById('searchForm');
const switchInput = document.getElementById('certificado');
const switchText  = document.getElementById('switchText');

/* ------------------------------------------------------------
   2. DATOS DEL PANEL (4 títulos por sección)
------------------------------------------------------------ */
const DATOS = {
    inicio: {
        titulo: 'Inicio',
        items: [
            { texto: 'Bienvenida',  imagen: 'im1.jpg', caption: 'Bienvenida a BMW Premium Selection' },
            { texto: 'Novedades',   imagen: 'im2.jpg', caption: 'Últimas novedades BMW' },
            { texto: 'Destacados',  imagen: 'im3.jpg', caption: 'Vehículos destacados' },
            { texto: 'Testimonios', imagen: 'im4.jpg', caption: 'Lo que dicen nuestros clientes' }
        ]
    },
    servicios: {
        titulo: 'Servicios',
        items: [
            { texto: 'Consultoría',   imagen: 'im5.jpg', caption: 'Asesoramiento personalizado' },
            { texto: 'Financiación',  imagen: 'im6.jpg', caption: 'BMW Bank a tu medida' },
            { texto: 'Garantía',      imagen: 'im7.jpg', caption: '2 años de garantía oficial' },
            { texto: 'Mantenimiento', imagen: 'im8.jpg', caption: 'Servicio técnico oficial' }
        ]
    },
    productos: {
        titulo: 'Productos',
        items: [
            { texto: 'BMW Serie 3', imagen: 'im9.jpg',  caption: 'Sedán deportivo' },
            { texto: 'BMW X1',      imagen: 'im10.jpg', caption: 'SUV compacto' },
            { texto: 'BMW X5',      imagen: 'im11.jpg', caption: 'SUV premium' },
            { texto: 'BMW i4',      imagen: 'im2.jpg',  caption: 'Eléctrico deportivo' }
        ]
    },
    contacto: {
        titulo: 'Contacto',
        items: [
            { texto: 'Email',          imagen: 'im1.jpg', caption: 'Escríbenos' },
            { texto: 'Teléfono',       imagen: 'im3.jpg', caption: 'Llámanos' },
            { texto: 'Oficina',        imagen: 'im4.jpg', caption: 'Visítanos' },
            { texto: 'Redes Sociales', imagen: 'im5.jpg', caption: 'Síguenos' }
        ]
    }
};

/* ------------------------------------------------------------
   3. CARRUSEL DEL FONDO
------------------------------------------------------------ */
function mostrarBgSlide(index) {
    if (bgSlides.length === 0) return;
    bgIndex = (index + bgSlides.length) % bgSlides.length;
    bgTrack.style.transform = `translateX(-${bgIndex * 100}%)`;
    bgDots.forEach((dot, i) => {
        dot.classList.toggle('active', i === bgIndex);
    });
}

function iniciarBgAutoplay() {
    detenerBgAutoplay();
    bgAutoplayId = setInterval(() => {
        mostrarBgSlide(bgIndex + 1);
    }, 7000);
}

function detenerBgAutoplay() {
    if (bgAutoplayId) {
        clearInterval(bgAutoplayId);
        bgAutoplayId = null;
    }
}

bgPrev.addEventListener('click', () => {
    mostrarBgSlide(bgIndex - 1);
    iniciarBgAutoplay();
});

bgNext.addEventListener('click', () => {
    mostrarBgSlide(bgIndex + 1);
    iniciarBgAutoplay();
});

bgDots.forEach(dot => {
    dot.addEventListener('click', () => {
        mostrarBgSlide(parseInt(dot.dataset.index, 10));
        iniciarBgAutoplay();
    });
});

bgCarousel.addEventListener('mouseenter', detenerBgAutoplay);
bgCarousel.addEventListener('mouseleave', iniciarBgAutoplay);

/* ------------------------------------------------------------
   4. PANEL DESPLEGABLE
------------------------------------------------------------ */
function posicionarPanel() {
    const navRect = nav.getBoundingClientRect();
    panel.style.top = navRect.bottom + 'px';
}

function construirLista(items) {
    itemsList.innerHTML = '';
    items.forEach((item, index) => {
        const li = document.createElement('li');
        li.textContent = item.texto;
        li.dataset.index = index;
        li.addEventListener('mouseenter', () => mostrarItem(item, li));
        li.addEventListener('click', () => mostrarItem(item, li));
        itemsList.appendChild(li);
    });
}

function mostrarItem(item, liActivo) {
    itemsList.querySelectorAll('li').forEach(li => li.classList.remove('active'));
    liActivo.classList.add('active');

    singleImg.src = item.imagen;
    singleImg.alt = item.caption;
    singleTitle.textContent = item.texto;
    singleText.textContent  = item.caption;
}

function abrirPanel(seccion) {
    const datos = DATOS[seccion];
    if (!datos) return;

    panelTitle.textContent = datos.titulo;
    construirLista(datos.items);

    const primerItem = datos.items[0];
    const primerLi   = itemsList.querySelector('li');
    mostrarItem(primerItem, primerLi);

    posicionarPanel();
    panel.classList.add('active');
    backdrop.classList.add('active');

    panel.style.transform = 'translateX(-50%) scaleY(0)';
    requestAnimationFrame(() => {
        panel.style.transform = 'translateX(-50%) scaleY(1)';
    });
}

function cerrarPanel() {
    panel.classList.remove('active');
    backdrop.classList.remove('active');
    itemsList.querySelectorAll('li').forEach(li => li.classList.remove('active'));
}

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        abrirPanel(link.dataset.seccion);
    });
});

panelClose.addEventListener('click', cerrarPanel);
backdrop.addEventListener('click', cerrarPanel);
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') cerrarPanel();
});

window.addEventListener('resize', () => {
    if (panel.classList.contains('active')) posicionarPanel();
});

/* ------------------------------------------------------------
   5. SWITCH "Vehículo certificado"
------------------------------------------------------------ */
switchInput.addEventListener('change', () => {
    switchText.textContent = switchInput.checked ? 'Sí' : 'No';
});

/* ------------------------------------------------------------
   6. FORMULARIO DE BÚSQUEDA
------------------------------------------------------------ */
searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const datos = {
        modelo:      document.getElementById('modelo').value,
        version:     document.getElementById('version').value,
        propulsion:  document.getElementById('propulsion').value,
        provincia:   document.getElementById('provincia').value,
        certificado: switchInput.checked
    };
    console.log('Búsqueda:', datos);
    alert(
        'Buscando vehículos...\n\n' +
        'Modelo: '      + (datos.modelo      || 'Cualquiera') + '\n' +
        'Versión: '     + (datos.version     || 'Cualquiera') + '\n' +
        'Propulsión: '  + (datos.propulsion  || 'Cualquiera') + '\n' +
        'Provincia: '   + (datos.provincia   || 'Cualquiera') + '\n' +
        'Certificado: ' + (datos.certificado ? 'Sí' : 'No')
    );
});

/* ------------------------------------------------------------
   7. CARRUSEL DE EXPOSITORES (2 imágenes por tarjeta)
------------------------------------------------------------ */
document.addEventListener('click', (event) => {
    const flecha = event.target.closest('.flecha');
    if (!flecha) return;

    const slider = flecha.closest('.coche-slider');
    if (!slider) return;

    const imagenes = [...slider.querySelectorAll('.coche-imagen')];
    if (imagenes.length < 2) return;

    const actual = Math.max(
        0,
        imagenes.findIndex((img) => img.classList.contains('activa'))
    );
    const paso = flecha.classList.contains('derecha') ? 1 : -1;
    const siguiente = (actual + paso + imagenes.length) % imagenes.length;

    imagenes[actual].classList.remove('activa');
    imagenes[siguiente].classList.add('activa');
});

// Autoplay por tarjeta (opcional)
document.querySelectorAll('.coche-card').forEach((card) => {
    const slider = card.querySelector('.coche-slider');
    if (!slider) return;
    const imagenes = [...slider.querySelectorAll('.coche-imagen')];
    if (imagenes.length < 2) return;

    let idx = 0;
    let timer = setInterval(() => {
        imagenes[idx].classList.remove('activa');
        idx = (idx + 1) % imagenes.length;
        imagenes[idx].classList.add('activa');
    }, 5000);

    card.addEventListener('mouseenter', () => clearInterval(timer));
    card.addEventListener('mouseleave', () => {
        timer = setInterval(() => {
            imagenes[idx].classList.remove('activa');
            idx = (idx + 1) % imagenes.length;
            imagenes[idx].classList.add('activa');
        }, 5000);
    });
});

/* ------------------------------------------------------------
   8. PARALLAX (fondo, flechas, dots y barra flotante)
------------------------------------------------------------ */
const bgParallax     = document.getElementById('bgCarousel');
const bgPrevEl       = document.getElementById('bgPrev');
const bgNextEl       = document.getElementById('bgNext');
const bgDotsEl       = document.getElementById('bgDots');
const barraFlotante  = document.querySelector('.barra-flotante');

const FACTOR_PARALLAX = 1.2;   // fondo, flechas y dots
const FACTOR_BARRA    = 0.6;   // barra flotante (más bajo = sube más lento)

let scrollActual = 0;
let tickingParallax = false;

function actualizarParallax() {
    const desplazamiento = scrollActual * FACTOR_PARALLAX;

    // Fondo: translateY negativo = sube
    bgParallax.style.transform = `translateY(-${desplazamiento}px)`;

    // Flechas: combinan su centrado (-50%) con el parallax
    bgPrevEl.style.transform = `translateY(calc(-50% - ${desplazamiento}px))`;
    bgNextEl.style.transform = `translateY(calc(-50% - ${desplazamiento}px))`;

    // Dots: centrado horizontal (-50%) + parallax vertical
    bgDotsEl.style.transform = `translate(-50%, -${desplazamiento}px)`;

    // Barra flotante: mantiene su -50% base y sube con el scroll
    if (barraFlotante) {
        const desplazamientoBarra = scrollActual * FACTOR_BARRA;
        barraFlotante.style.transform =
            `translateY(calc(-50% - ${desplazamientoBarra}px))`;

        // Ocultarla cuando suba demasiado (cerca del borde superior)
        const limite         = window.innerHeight * 0.15;
        const posicionActual = window.innerHeight * 0.78 - desplazamientoBarra;
        if (posicionActual < limite) {
            barraFlotante.style.opacity = '0';
            barraFlotante.style.pointerEvents = 'none';
        } else {
            barraFlotante.style.opacity = '1';
            barraFlotante.style.pointerEvents = 'auto';
        }
    }

    tickingParallax = false;
}

window.addEventListener('scroll', () => {
    scrollActual = window.scrollY || window.pageYOffset;
    if (!tickingParallax) {
        window.requestAnimationFrame(actualizarParallax);
        tickingParallax = true;
    }
}, { passive: true });

actualizarParallax();

/* ------------------------------------------------------------
   9. NAVBAR: ocultar al bajar, mostrar al subir
------------------------------------------------------------ */
const mainNav = document.getElementById('mainNav');
const UMBRAL_SCROLL = 80;   // píxeles de scroll antes de empezar a ocultar

let lastScrollY     = window.scrollY || window.pageYOffset;
let tickingNav      = false;

function actualizarNavbar() {
    const scrollY = window.scrollY || window.pageYOffset;

    // Cerca del top: siempre visible, sin fondo sólido
    if (scrollY <= UMBRAL_SCROLL) {
        mainNav.classList.remove('nav-oculta');
        mainNav.classList.remove('nav-scrolled');
        lastScrollY = scrollY;
        return;
    }

    // Añadir fondo sólido cuando ya hay scroll
    mainNav.classList.add('nav-scrolled');

    // Detectar dirección del scroll
    const bajando = scrollY > lastScrollY;

    if (bajando) {
        // Bajando → ocultar (sube hacia arriba)
        mainNav.classList.add('nav-oculta');
    } else {
        // Subiendo → mostrar
        mainNav.classList.remove('nav-oculta');
    }

    lastScrollY = scrollY;
}

window.addEventListener('scroll', () => {
    if (!tickingNav) {
        window.requestAnimationFrame(() => {
            actualizarNavbar();
            tickingNav = false;
        });
        tickingNav = true;
    }
}, { passive: true });

actualizarNavbar();

/* ------------------------------------------------------------
   10. TOGGLE DE LOS SLIDERS (ocultar / mostrar opciones)
------------------------------------------------------------ */
document.querySelectorAll('.slider-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
        const bloque    = btn.closest('.slider-bloque');
        const contenido = bloque.querySelector('.slider-contenido');
        const abierto   = contenido.classList.toggle('activo');

        btn.setAttribute('aria-expanded', abierto ? 'true' : 'false');

        const toggleTexto = btn.querySelector('.slider-toggle-texto');
        if (toggleTexto) {
            toggleTexto.textContent = abierto
                ? (bloque.querySelector('#sliderProvincias') ? 'Ocultar provincias' : 'Ocultar modelos')
                : (bloque.querySelector('#sliderProvincias') ? 'Mostrar provincias' : 'Mostrar modelos');
        }
    });
});

/* ------------------------------------------------------------
   11. INICIALIZACIÓN
------------------------------------------------------------ */
mostrarBgSlide(0);
iniciarBgAutoplay();