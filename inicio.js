//--------------------------------------//
//--|funcionalidad_menu_de_navegacion|--//
//--------------------------------------//
const barra = document.querySelector('nav');
const medirBarra = () => document.documentElement.style.setProperty('--navh', barra.offsetHeight + 'px');
medirBarra();
addEventListener('resize', medirBarra);
new ResizeObserver(medirBarra).observe(barra);
const raiz = document.documentElement;
const btnTema = document.getElementById('tema');
let tema;
try { tema = localStorage.getItem('tema'); } catch (e) {}
if (!tema) tema = matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light';
function aplicarTema() {
    raiz.dataset.theme = tema;
    btnTema.setAttribute('aria-label', tema === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
}
btnTema.onclick = () => {
    tema = tema === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('tema', tema); } catch (e) {}
    aplicarTema();
};
aplicarTema();
const btnMenu = document.getElementById('menu');
function menu(abrir) {
    barra.classList.toggle('open', abrir);
    btnMenu.setAttribute('aria-expanded', abrir);
    btnMenu.setAttribute('aria-label', abrir ? 'Cerrar menú' : 'Abrir menú');
}
btnMenu.onclick = () => menu(!barra.classList.contains('open'));                      
barra.addEventListener('click', e => { if (e.target.closest('ul a')) menu(false); }); 
addEventListener('keydown', e => { if (e.key === 'Escape') menu(false); });
//----------------------------//
//--|funcionalidad_carrusel|--//
//----------------------------//
const slides = [...document.querySelectorAll('.slide')];
const dots = document.getElementById('dots');
const TIEMPO = 4000;
let i = 0;          
let t;              
slides.forEach((_, k) => {
    const b = document.createElement('button');
    b.setAttribute('aria-label', 'Imagen ' + (k + 1));
    b.onclick = () => { ir(k); auto(); };
    dots.appendChild(b);
});
function ir(n) {
    i = (n + slides.length) % slides.length;
    slides.forEach((s, k) => {
        s.classList.toggle('on', k === i);
        s.setAttribute('aria-hidden', k !== i);
    });
    [...dots.children].forEach((d, k) => d.classList.toggle('on', k === i));
}
function auto() {
    clearInterval(t);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    t = setInterval(() => ir(i + 1), TIEMPO);
}
document.getElementById('prev').onclick = () => { ir(i - 1); auto(); };
document.getElementById('next').onclick = () => { ir(i + 1); auto(); };
let x0 = null;
const carEl = document.querySelector('.car');
carEl.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
carEl.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    x0 = null;
    if (Math.abs(dx) > 40) { ir(dx < 0 ? i + 1 : i - 1); auto(); }
});
ir(0);
auto();
auto();
//---------------------------//
//--|funcionalidad_chatbot|--//
//---------------------------//
    (function () {
        const log    = document.getElementById('chat-log');
        const opts   = document.getElementById('chat-opts');
        const panel  = document.getElementById('chat');
        const fab    = document.getElementById('bot-open');
        const wrap   = document.getElementById('bot');
        const tip    = document.getElementById('bot-tip');
        const cerrar = document.getElementById('chat-close');
        if (!log || !opts || !panel || !fab) return;
        function contacto() {
            const mail = document.querySelector('footer a[href^="mailto:"]');
            const tel  = document.querySelector('footer a[href^="tel:"]');
            const l = ['Puedes comunicarte con el ingeniero desde la página Contáctame o por estos medios:'];
            if (mail) l.push('Correo: ' + mail.textContent.trim());
            if (tel)  l.push('Teléfono: ' + tel.textContent.trim());
            return l.join('\n');
        }
        //----------------------------------//
        //--|temas_preguntas_y_respuestas|--//
        //----------------------------------//
        const MENU = [
            { ic: '💼', t: 'Servicios', qs: [
                {
                    q: '¿Qué servicios ofrece el ingeniero?',
                    a: {
                        tipo: 'lista',
                        intro: 'El ingeniero ofrece diferentes servicios relacionados con la programación y el desarrollo de software:',
                        items: [
                            { ic: '💻', txt: 'Lenguajes de programación' },
                            { ic: '🌐', txt: 'Desarrollo de sitios web' },
                            { ic: '🎮', txt: 'Desarrollo de juegos' },
                            { ic: '📊', txt: 'Paneles de control' },
                            { ic: '🛠️', txt: 'Mantenimiento y soporte' },
                            { ic: '⚙️', txt: 'Proyectos personalizados' }
                        ]
                    },
                    l: ['Ver servicios', '#servicios']
                },
                {
                    q: '¿Hace paneles de control?',
                    a: 'Sí. El ingeniero desarrolla sistemas de gestión para controlar inventario, ventas o procesos internos de manera ordenada y eficiente.',
                    l: ['Ver servicios', '#servicios']
                },
                {
                    q: '¿Da mantenimiento y soporte?',
                    a: 'Sí. El ingeniero hace correcciones, mejoras y actualizaciones de aplicaciones ya existentes, sin importar si el proyecto lo construyó él u otra persona.',
                    l: ['Ver servicios', '#servicios']
                },
                {
                    q: '¿Hace proyectos personalizados?',
                    a: 'Sí. El ingeniero toma la idea del cliente y la desarrolla a la medida, desde el planteamiento inicial hasta un producto funcional.',
                    l: ['Ver servicios', '#servicios']
                },
                {
                    q: '¿Acepta proyectos pequeños?',
                    a: 'Sí. El ingeniero trabaja desde ajustes puntuales hasta sistemas completos.'
                },
                {
                    q: '¿Necesito tener el diseño listo?',
                    a: 'No. Si el cliente no tiene uno, el ingeniero lo ayuda a definirlo como parte del proyecto.'
                }
            ]},
            { ic: '🧩', t: 'Proyectos y tecnologías', qs: [
                {
                    q: '¿Qué proyectos tiene el ingeniero?',
                    a: 'El ingeniero tiene proyectos desarrollados en diferentes lenguajes y tecnologías, como Agenda de contactos, elaborado en PSeInt, y Agricultura hidropónica, desarrollado en Java. Si deseas conocer más proyectos que ha realizado el ingeniero, puedes consultarlos aquí:',
                    l: ['Ver proyectos', '#proyectos']
                },
                {
                    q: '¿Qué tecnologías maneja?',
                    a: {
                        tipo: 'grupos',
                        intro: 'El ingeniero trabaja con diferentes lenguajes y herramientas:',
                        grupos: [
                            {
                                ic: '💻',
                                titulo: 'Lenguajes de programación',
                                items: [
                                    '🧩 PSeInt',
                                    '🐍 Python',
                                    '☕ Java',
                                    '🪟 Visual Basic'
                                ]
                            },
                            {
                                ic: '🌐',
                                titulo: 'Desarrollo web',
                                items: [
                                    '🧱 HTML',
                                    '🎨 CSS',
                                    '⚡ JavaScript',
                                    '🐘 PHP',
                                    '🛠️ XAMPP',
                                    '🗄️ phpMyAdmin'
                                ]
                            },
                            {
                                ic: '🎮',
                                titulo: 'Desarrollo de juegos',
                                items: [
                                    '🕹️ GameMaker Studio 2',
                                    '🖌️ Piskel'
                                ]
                            }
                        ]
                    },
                    l: ['Ver sus habilidades', '#habilidades']
                },
                {
                    q: '¿Tiene proyectos web?',
                    a: {
                        tipo: 'lista',
                        intro: 'Sí, el ingeniero ha desarrollado los siguientes proyectos web:',
                        items: [
                            {
                                ic: '🔑',
                                titulo: 'Sistema de autenticación',
                                txt: 'Tanto en frontend como backend.'
                            },
                            {
                                ic: '💼',
                                titulo: 'Portafolio',
                                txt: 'Desarrollado con tecnologías frontend. Es el sitio web que estás visitando actualmente.'
                            }
                        ],
                        cierre: 'Hasta ahora, el ingeniero ha realizado estos dos proyectos de desarrollo web, pero más adelante desarrollará muchos más.'
                    },
                    l: ['Ver proyectos', '#proyectos']
                },
                {
                    q: '¿Tiene videojuegos?',
                    a: {
                        tipo: 'lista',
                        intro: 'Sí, el ingeniero ha desarrollado un videojuego que fue su proyecto de grado, el cual es:',
                        items: [
                            {
                                ic: '🎮',
                                titulo: 'Historia de Cartagena de Indias:',
                                txt: 'Videojuego educativo retro sobre la historia de Cartagena de Indias.'
                            },
                            {
                                ic: '🛠️',
                                titulo: 'Herramientas utilizadas:',
                                txt: 'GameMaker Studio 2 y Piskel.'
                            }
                        ]
                    },
                    l: ['Ver proyectos', '#proyectos']
                }
            ]},
            { ic: '💰', t: 'Cotización y entrega', qs: [
                {
                    q: '¿Cómo cotiza?',
                    a: 'El ingeniero no maneja precios fijos publicados porque cada proyecto es distinto. El cliente cuenta su idea en el formulario y el ingeniero le da un estimado según el alcance real, sin compromiso.',
                    l: ['Cómo cotiza', '#como-cotizo']
                },
                {
                    q: '¿Cómo es el pago?',
                    a: 'El ingeniero lo define junto con el cliente al acordar el alcance, según el tamaño del proyecto.'
                },
                {
                    q: '¿Cuánto tiempo toma un proyecto?',
                    a: 'Depende del alcance. El ingeniero entrega un estimado de tiempo al definirlo junto con el cliente.'
                },
                {
                    q: '¿Entrega el código fuente?',
                    a: 'Sí. El cliente recibe el proyecto completo, listo para usar o seguir modificando.'
                },
                {
                    q: '¿Se pueden pedir cambios después de la entrega?',
                    a: 'Sí, dentro de lo acordado. El ingeniero cotiza aparte los ajustes mayores.'
                }
            ]},
            { ic: '🤝', t: 'Trabajar con el ingeniero', qs: [
                {
                    q: '¿Quién es el ingeniero?',
                    a: 'Juan Felipe es Ingeniero Informático. Se especializa en desarrollo web y desarrollo de juegos, y disfruta todo el proceso: desde pensar la lógica de una funcionalidad hasta pulir los detalles de la interfaz. Hoy sigue aprendiendo frameworks modernos de frontend.',
                    l: ['Sobre el ingeniero', '#sobre-mi']
                },
                {
                    q: '¿Cómo trabaja?',
                    a: {
                        tipo: 'pasos',
                        intro: 'El ingeniero trabaja mediante cuatro pasos:',
                        items: [
                            'El cliente le cuenta su idea.',
                            'Definen el alcance y el tiempo.',
                            'El ingeniero desarrolla el proyecto con avances constantes.',
                            'Entrega y soporte, con ajustes posteriores si hacen falta.'
                        ]
                    },
                    l: ['Cómo trabaja', '#como-trabajo']
                },
                {
                    q: '¿Por qué trabajar con él?',
                    a: {
                        tipo: 'lista',
                        intro: 'Trabajar con el ingeniero ofrece las siguientes ventajas:',
                        items: [
                            { ic: '💬', txt: 'Comunicación constante: el cliente sabe en qué va su proyecto en todo momento.' },
                            { ic: '🔍', txt: 'Atención al detalle: el ingeniero cuida tanto la lógica como la experiencia final.' },
                            { ic: '⚙️', txt: 'Soluciones a la medida: nada de plantillas genéricas, cada proyecto se adapta.' }
                        ]
                    },
                    l: ['Ver por qué', '#por-que']
                }
            ]},
            { ic: '📬', t: 'Contacto', qs: [
                {
                    q: '¿Cómo contacto al ingeniero?',
                    a: null,
                    l: ['Ir a Contáctame', '#contactame']
                },
                {
                    q: '¿Dónde está ubicado?',
                    a: 'El ingeniero está en Cartagena de Indias, Colombia.',
                    l: ['Ir a Contáctame', '#contactame']
                }
            ]}
        ];

        //--------------------------------//
        //--|agregar_un_mensaje_al_chat|--//
        //--------------------------------//
        function add(clase, texto, link) {
            const d = document.createElement('div');
            d.className = 'msg ' + clase;
            if (typeof texto === 'string') {
                const p = document.createElement('p');
                p.className = 'msg-text';
                p.textContent = texto;
                d.appendChild(p);
            }
            else if (texto && typeof texto === 'object') {
                const intro = document.createElement('p');
                intro.className = 'msg-intro';
                intro.textContent = texto.intro || '';
                if (texto.intro) {
                    d.appendChild(intro);
                }
                //------------------------------//
                //--|crear_lista_de_elementos|--//
                //------------------------------//
                if (texto.tipo === 'lista') {
                    const lista = document.createElement('div');
                    lista.className = 'msg-list';
                    texto.items.forEach(function (item) {
                        const elemento = document.createElement('div');
                        elemento.className = 'msg-item';
                        const icono = document.createElement('span');
                        icono.className = 'msg-item-ic';
                        icono.textContent = item.ic;
                        const contenido = document.createElement('span');
                        contenido.className = 'msg-item-txt';
                        if (item.titulo) {
                            const titulo = document.createElement('strong');
                            titulo.textContent = item.titulo;
                            contenido.appendChild(titulo);
                            contenido.appendChild(document.createTextNode(' '));
                        }
                        if (item.txt) {
                            contenido.appendChild(document.createTextNode(item.txt));
                        }
                        elemento.appendChild(icono);
                        elemento.appendChild(contenido);
                        lista.appendChild(elemento);
                    });
                    d.appendChild(lista);
                    if (texto.cierre) {
                        const cierre = document.createElement('p');
                        cierre.className = 'msg-cierre';
                        cierre.textContent = texto.cierre;
                        d.appendChild(cierre);
                    }
                }
                //---------------------------------//
                //--|crear_grupos_de_tecnologias|--//
                //---------------------------------//
                else if (texto.tipo === 'grupos') {
                    const grupos = document.createElement('div');
                    grupos.className = 'msg-grupos';
                    texto.grupos.forEach(function (grupo) {
                        const bloque = document.createElement('div');
                        bloque.className = 'msg-grupo';
                        const encabezado = document.createElement('div');
                        encabezado.className = 'msg-grupo-h';
                        const icono = document.createElement('span');
                        icono.className = 'msg-grupo-ic';
                        icono.textContent = grupo.ic;
                        const titulo = document.createElement('span');
                        titulo.className = 'msg-grupo-t';
                        titulo.textContent = grupo.titulo;
                        encabezado.appendChild(icono);
                        encabezado.appendChild(titulo);
                        bloque.appendChild(encabezado);
                        const elementos = document.createElement('div');
                        elementos.className = 'msg-grupo-items';
                        grupo.items.forEach(function (item) {
                            const etiqueta = document.createElement('span');
                            etiqueta.className = 'msg-etiqueta';
                            etiqueta.textContent = item;
                            elementos.appendChild(etiqueta);
                        });
                        bloque.appendChild(elementos);
                        grupos.appendChild(bloque);
                    });
                    d.appendChild(grupos);
                }
                //--------------------------//
                //--|crear_lista_de_pasos|--//
                //--------------------------//
                else if (texto.tipo === 'pasos') {
                    const pasos = document.createElement('ol');
                    pasos.className = 'msg-steps';
                    texto.items.forEach(function (item) {
                        const paso = document.createElement('li');
                        paso.textContent = item;
                        pasos.appendChild(paso);
                    });
                    d.appendChild(pasos);
                }
            }
            if (link) {
                const a = document.createElement('a');
                a.className = 'msg-link';
                a.href = link[1];
                a.textContent = link[0] + ' →';
                d.appendChild(a);
            }
            log.appendChild(d);
            log.scrollTop = log.scrollHeight;
            return d;
        }
        //--------------------//
        //--|crear_un_boton|--//
        //--------------------//
        function btn(texto, clase, fn) {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = clase;
            b.textContent = texto;
            b.addEventListener('click', fn);
            return b;
        }
        //--------------------//
        //--|lista_de_temas|--//
        //--------------------//
        function menuPrincipal(foco) {
            opts.textContent = '';
            const t = document.createElement('p');
            t.className = 'opt-t';
            t.textContent = 'Elige un tema';
            opts.appendChild(t);
            for (const c of MENU) {
                opts.appendChild(btn(c.ic + ' ' + c.t, 'opt', () => tema(c, true)));
            }
            opts.scrollTop = 0;
            if (foco) opts.querySelector('.opt').focus({ preventScroll: true });
        }
        //--------------------------//
        //--|preguntas_de_un_tema|--//
        //--------------------------//
        function tema(c, foco) {
            opts.textContent = '';
            const h = document.createElement('div');
            h.className = 'opt-h';
            h.appendChild(btn('← Temas', 'opt-back', () => menuPrincipal(true)));
            const s = document.createElement('span');
            s.textContent = c.ic + ' ' + c.t;
            h.appendChild(s);
            opts.appendChild(h);
            for (const x of c.qs) {
                opts.appendChild(btn(x.q, 'opt', () => {
                    add('me', x.q);
                    add('bot', x.a === null ? contacto() : x.a, x.l);
                }));
            }
            opts.scrollTop = 0;
            if (foco) opts.querySelector('.opt').focus({ preventScroll: true });
        }
        //----------------------------//
        //--|abrir_y_cerrar_el_chat|--//
        //----------------------------//
        function abrir() {
            panel.hidden = false;
            wrap.classList.add('open');
            fab.setAttribute('aria-expanded', 'true');
            fab.setAttribute('aria-label', 'Cerrar el asistente');
            if (tip) tip.hidden = true;
            log.scrollTop = log.scrollHeight;
            const f = opts.querySelector('button');
            if (f) f.focus({ preventScroll: true });
        }
        function cerrarChat(volver) {
            panel.hidden = true;
            wrap.classList.remove('open');
            fab.setAttribute('aria-expanded', 'false');
            fab.setAttribute('aria-label', 'Abrir el asistente del portafolio');
            if (volver) fab.focus({ preventScroll: true });
        }
        //-------------------------//
        //--|eventos_del_chatbot|--//
        //-------------------------//
        fab.addEventListener('click', () => panel.hidden ? abrir() : cerrarChat(true));
        cerrar.addEventListener('click', () => cerrarChat(true));
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape' && !panel.hidden) cerrarChat(true);
        });
        setTimeout(() => {
            if (tip) tip.hidden = true;
        }, 12000);
        add('bot', '¡Hola! Soy el asistente virtual del portafolio del ingeniero Juan Felipe. Elige un tema y toca la pregunta que quieras resolver: te contaré qué hace el ingeniero y cómo puede ayudarte.');
        menuPrincipal(false);
    })();