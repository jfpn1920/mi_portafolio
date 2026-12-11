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
//-------------------------------------//
//--|funcionalidad_filtros_proyectos|--//
//-------------------------------------//
document.addEventListener('DOMContentLoaded', function () {
    var busca = document.getElementById('pbusca');
    var lista = document.getElementById('plista');
    var selCat = document.getElementById('ptipo');
    var selTipo = document.getElementById('ptp');
    var selTec = document.getElementById('ptec');
    var listaLenguajes = document.getElementById('plista-lenguajes');
    function normalizar(texto) {
        return texto.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
    }
    //-----------------------//
    //--|barra_de_busqueda|--//
    //-----------------------//
    function buscar() {
        var texto = normalizar(busca.value);
        var contenedor = lista;
        if (lista.style.display === 'none') {
            contenedor = listaLenguajes;
        }
        var mensajeViejo = contenedor.querySelector('.pmensaje');
        if (mensajeViejo) {
            mensajeViejo.remove();
        }
        var tarjetas = contenedor.querySelectorAll('.pc');
        var encontrados = 0;
        tarjetas.forEach(function (tarjeta) {
            var nombre = tarjeta.querySelector('h3').textContent;
            var tecnologia = tarjeta.querySelector('.tech b').textContent;
            var contenido = normalizar(nombre + ' ' + tecnologia);
            if (contenido.indexOf(texto) !== -1) {
                tarjeta.style.display = '';
                encontrados++;
            } else {
                tarjeta.style.display = 'none';
            }
        });
        if (tarjetas.length > 0 && encontrados === 0) {
            contenedor.insertAdjacentHTML('beforeend', '<p class="pvacio pmensaje">No se encontraron proyectos.</p>');
        }
    }
    //----------------//
    //--|categorias|--//
    //----------------//
    function cambiarCategoria() {
        selTipo.value = 'todos';
        selTec.value = 'todos';
        if (selCat.value === 'lenguajes') {
            var contenidoLenguajes = `
                <div class="card pc">
                    <div class="logo">📒</div>
                    <h3>Agenda de contactos</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Menú de 7 opciones</li>
                            <li>Hasta 20 contactos</li>
                        </ul>
                        <div class="tech">
                            <small>Lenguaje de programación</small>
                            <b>PSeInt</b>
                        </div>
                        <a class="btn" href="#">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">👨‍👩‍👧</div>
                    <h3>Ahorro familiar</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Menú de 7 opciones</li>
                            <li>Hasta 20 contactos</li>
                        </ul>
                        <div class="tech">
                            <small>Lenguaje de programación</small>
                            <b>PSeInt</b>
                        </div>
                        <a class="btn" href="#">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🌱</div>
                    <h3>Agricultura hidropónica</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Menú de 7 opciones</li>
                            <li>Hasta 20 contactos</li>
                        </ul>
                        <div class="tech">
                            <small>Lenguaje de programación</small>
                            <b>Java</b>
                        </div>
                        <a class="btn" href="#">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🌱</div>
                    <h3>Agricultura hidropónica</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Menú de 7 opciones</li>
                            <li>Hasta 20 contactos</li>
                        </ul>
                        <div class="tech">
                            <small>Lenguaje de programación</small>
                            <b>Java</b>
                        </div>
                        <a class="btn" href="#">Ver proyecto</a>
                    </div>
                </div>
            `;
            listaLenguajes.innerHTML = contenidoLenguajes;
            lista.style.display = 'none';
            listaLenguajes.style.display = 'grid';
        }
        else if (selCat.value === 'web') {
            var contenidoWeb = `
                <div class="card pc">
                    <div class="logo">🏛️</div>
                    <h3>Plataforma web gubernamental</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Diseño responsivo</li>
                            <li>Formularios de trámites</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>HTML, CSS, JavaScript</b>
                        </div>
                        <a class="btn" href="#">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🍔</div>
                    <h3>Plantilla de comida rápida</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Menú de productos</li>
                            <li>Carrito de pedidos</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>HTML, CSS, JavaScript</b>
                        </div>
                        <a class="btn" href="#">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">💼</div>
                    <h3>Mi portafolio</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>5 páginas enlazadas</li>
                            <li>Modo claro y oscuro</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>HTML, CSS, JavaScript</b>
                        </div>
                        <a class="btn" href="#">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🛒</div>
                    <h3>Tienda en línea</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Catálogo de productos</li>
                            <li>Filtro por categoría</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>HTML, CSS, JavaScript</b>
                        </div>
                        <a class="btn" href="#">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">📝</div>
                    <h3>Blog personal</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Lista de artículos</li>
                            <li>Buscador de entradas</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>HTML, CSS, JavaScript</b>
                        </div>
                        <a class="btn" href="#">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🚀</div>
                    <h3>Landing page</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Una sola página</li>
                            <li>Formulario de contacto</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>HTML, CSS, JavaScript</b>
                        </div>
                        <a class="btn" href="#">Ver proyecto</a>
                    </div>
                </div>
            `;
            listaLenguajes.innerHTML = contenidoWeb;
            lista.style.display = 'none';
            listaLenguajes.style.display = 'grid';
        }
        else if (selCat.value === 'juegos') {
            var contenidoJuegos = `
                <div class="card pc">
                    <div class="logo">🎮</div>
                    <h3>Cartagena Retro</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Videojuego de estilo retro</li>
                            <li>Ambientado en Cartagena</li>
                        </ul>
                        <div class="tech">
                            <small>Motor de juego</small>
                            <b>Unity</b>
                        </div>
                        <a class="btn" href="#">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🐍</div>
                    <h3>Juego de la serpiente</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Movimiento con el teclado</li>
                            <li>Puntaje en pantalla</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>HTML, CSS, JavaScript</b>
                        </div>
                        <a class="btn" href="#">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🧩</div>
                    <h3>Juego de memoria</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Cartas con parejas</li>
                            <li>Contador de intentos</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>HTML, CSS, JavaScript</b>
                        </div>
                        <a class="btn" href="#">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🚗</div>
                    <h3>Carreras 2D</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Esquiva obstáculos</li>
                            <li>Dificultad progresiva</li>
                        </ul>
                        <div class="tech">
                            <small>Motor de juego</small>
                            <b>Unity</b>
                        </div>
                        <a class="btn" href="#">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">👾</div>
                    <h3>Plataformas 2D</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Saltos y enemigos</li>
                            <li>3 niveles</li>
                        </ul>
                        <div class="tech">
                            <small>Motor de juego</small>
                            <b>Unity</b>
                        </div>
                        <a class="btn" href="#">Ver proyecto</a>
                    </div>
                </div>
            `;
            listaLenguajes.innerHTML = contenidoJuegos;
            lista.style.display = 'none';
            listaLenguajes.style.display = 'grid';
        }
        else {
            lista.style.display = 'grid';
            listaLenguajes.style.display = 'none';
        }
    }
    //----------------------//
    //--|tipo_de_proyecto|--//
    //----------------------//
    function cambiarTipo() {
        selTec.value = 'todos';
        if (selTipo.value === 'todos') {
            cambiarCategoria();
        }
        else if (selTipo.value === 'Consola') {
            var contenidoConsola = `
                <div class="card pc">
                    <div class="logo">📒</div>
                    <h3>Agenda de contactos</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Menú de 7 opciones</li>
                            <li>Hasta 20 contactos</li>
                        </ul>
                        <div class="tech">
                            <small>Lenguaje de programación</small>
                            <b>PSeInt</b>
                        </div>
                        <a class="btn" href="#">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">👨‍👩‍👧</div>
                    <h3>Ahorro familiar</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Menú de 7 opciones</li>
                            <li>Hasta 20 contactos</li>
                        </ul>
                        <div class="tech">
                            <small>Lenguaje de programación</small>
                            <b>PSeInt</b>
                        </div>
                        <a class="btn" href="#">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🌱</div>
                    <h3>Agricultura hidropónica</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Menú de 7 opciones</li>
                            <li>Hasta 20 contactos</li>
                        </ul>
                        <div class="tech">
                            <small>Lenguaje de programación</small>
                            <b>Java</b>
                        </div>
                        <a class="btn" href="#">Ver proyecto</a>
                    </div>
                </div>
            `;
            listaLenguajes.innerHTML = contenidoConsola;
            lista.style.display = 'none';
            listaLenguajes.style.display = 'grid';
        }
        else if (selTipo.value === 'Panel de control') {
            listaLenguajes.innerHTML = '<p class="pvacio">Aún no hay proyectos de este tipo.</p>';
            lista.style.display = 'none';
            listaLenguajes.style.display = 'grid';
        }
        else if (selTipo.value === 'Sitio web') {
            var contenidoSitioWeb = `
                <div class="card pc">
                    <div class="logo">🏛️</div>
                    <h3>Plataforma web gubernamental</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Diseño responsivo</li>
                            <li>Formularios de trámites</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>HTML, CSS, JavaScript</b>
                        </div>
                        <a class="btn" href="#">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🍔</div>
                    <h3>Plantilla de comida rápida</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Menú de productos</li>
                            <li>Carrito de pedidos</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>HTML, CSS, JavaScript</b>
                        </div>
                        <a class="btn" href="#">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">💼</div>
                    <h3>Mi portafolio</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>5 páginas enlazadas</li>
                            <li>Modo claro y oscuro</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>HTML, CSS, JavaScript</b>
                        </div>
                        <a class="btn" href="#">Ver proyecto</a>
                    </div>
                </div>
            `;
            listaLenguajes.innerHTML = contenidoSitioWeb;
            lista.style.display = 'none';
            listaLenguajes.style.display = 'grid';
        }
        else if (selTipo.value === 'Videojuego') {
            var contenidoVideojuego = `
                <div class="card pc">
                    <div class="logo">🎮</div>
                    <h3>Cartagena Retro</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Videojuego de estilo retro</li>
                            <li>Ambientado en Cartagena</li>
                        </ul>
                        <div class="tech">
                            <small>Motor de juego</small>
                            <b>Unity</b>
                        </div>
                        <a class="btn" href="#">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🐍</div>
                    <h3>Juego de la serpiente</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Movimiento con el teclado</li>
                            <li>Puntaje en pantalla</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>HTML, CSS, JavaScript</b>
                        </div>
                        <a class="btn" href="#">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🧩</div>
                    <h3>Juego de memoria</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Cartas con parejas</li>
                            <li>Contador de intentos</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>HTML, CSS, JavaScript</b>
                        </div>
                        <a class="btn" href="#">Ver proyecto</a>
                    </div>
                </div>
            `;
            listaLenguajes.innerHTML = contenidoVideojuego;
            lista.style.display = 'none';
            listaLenguajes.style.display = 'grid';
        }
    }
    //-----------------//
    //--|tecnologias|--//
    //-----------------//
    function cambiarTecnologia() {
        if (selTec.value === 'todos') {
            cambiarCategoria();
        }
        else if (selTec.value === 'PSeInt') {
            selTipo.value = 'todos';
            var contenidoPseint = `
                <div class="card pc">
                    <div class="logo">📒</div>
                    <h3>Agenda de contactos</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Menú de 7 opciones</li>
                            <li>Hasta 20 contactos</li>
                        </ul>
                        <div class="tech">
                            <small>Lenguaje de programación</small>
                            <b>PSeInt</b>
                        </div>
                        <a class="btn" href="#">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">👨‍👩‍👧</div>
                    <h3>Ahorro familiar</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Menú de 7 opciones</li>
                            <li>Hasta 20 contactos</li>
                        </ul>
                        <div class="tech">
                            <small>Lenguaje de programación</small>
                            <b>PSeInt</b>
                        </div>
                        <a class="btn" href="#">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">📅</div>
                    <h3>Ahorro mensual</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Menú de 7 opciones</li>
                            <li>Hasta 20 contactos</li>
                        </ul>
                        <div class="tech">
                            <small>Lenguaje de programación</small>
                            <b>PSeInt</b>
                        </div>
                        <a class="btn" href="#">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🗓️</div>
                    <h3>Ahorro semanal</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Menú de 7 opciones</li>
                            <li>Hasta 20 contactos</li>
                        </ul>
                        <div class="tech">
                            <small>Lenguaje de programación</small>
                            <b>PSeInt</b>
                        </div>
                        <a class="btn" href="#">Ver proyecto</a>
                    </div>
                </div>
            `;
            listaLenguajes.innerHTML = contenidoPseint;
            lista.style.display = 'none';
            listaLenguajes.style.display = 'grid';
        }
        else if (selTec.value === 'Python') {
            selTipo.value = 'todos';
            listaLenguajes.innerHTML = '<p class="pvacio">Aún no hay proyectos con esta tecnología.</p>';
            lista.style.display = 'none';
            listaLenguajes.style.display = 'grid';
        }
        else if (selTec.value === 'Java') {
            selTipo.value = 'todos';
            var contenidoJava = `
                <div class="card pc">
                    <div class="logo">🌱</div>
                    <h3>Agricultura hidropónica</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Menú de 7 opciones</li>
                            <li>Hasta 20 contactos</li>
                        </ul>
                        <div class="tech">
                            <small>Lenguaje de programación</small>
                            <b>Java</b>
                        </div>
                        <a class="btn" href="#">Ver proyecto</a>
                    </div>
                </div>
            `;
            listaLenguajes.innerHTML = contenidoJava;
            lista.style.display = 'none';
            listaLenguajes.style.display = 'grid';
        }
        else if (selTec.value === 'Visual Basic') {
            selTipo.value = 'todos';
            listaLenguajes.innerHTML = '<p class="pvacio">Aún no hay proyectos con esta tecnología.</p>';
            lista.style.display = 'none';
            listaLenguajes.style.display = 'grid';
        }
        else if (selTec.value === 'Frontend') {
            selTipo.value = 'todos';
            var contenidoFrontend = `
                <div class="card pc">
                    <div class="logo">🏛️</div>
                    <h3>Plataforma web gubernamental</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Diseño responsivo</li>
                            <li>Formularios de trámites</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>HTML, CSS, JavaScript</b>
                        </div>
                        <a class="btn" href="#">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🍔</div>
                    <h3>Plantilla de comida rápida</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Menú de productos</li>
                            <li>Carrito de pedidos</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>HTML, CSS, JavaScript</b>
                        </div>
                        <a class="btn" href="#">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">💼</div>
                    <h3>Mi portafolio</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>5 páginas enlazadas</li>
                            <li>Modo claro y oscuro</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>HTML, CSS, JavaScript</b>
                        </div>
                        <a class="btn" href="#">Ver proyecto</a>
                    </div>
                </div>
            `;
            listaLenguajes.innerHTML = contenidoFrontend;
            lista.style.display = 'none';
            listaLenguajes.style.display = 'grid';
        }
        else if (selTec.value === 'Backend') {
            selTipo.value = 'todos';
            listaLenguajes.innerHTML = '<p class="pvacio">Aún no hay proyectos con esta tecnología.</p>';
            lista.style.display = 'none';
            listaLenguajes.style.display = 'grid';
        }
        else if (selTec.value === 'Videojuegos') {
            selTipo.value = 'todos';
            var contenidoVideojuegos = `
                <div class="card pc">
                    <div class="logo">🎮</div>
                    <h3>Cartagena Retro</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Videojuego de estilo retro</li>
                            <li>Ambientado en Cartagena</li>
                        </ul>
                        <div class="tech">
                            <small>Motor de juego</small>
                            <b>Unity</b>
                        </div>
                        <a class="btn" href="#">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🐍</div>
                    <h3>Juego de la serpiente</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Movimiento con el teclado</li>
                            <li>Puntaje en pantalla</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>HTML, CSS, JavaScript</b>
                        </div>
                        <a class="btn" href="#">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🧩</div>
                    <h3>Juego de memoria</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Cartas con parejas</li>
                            <li>Contador de intentos</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>HTML, CSS, JavaScript</b>
                        </div>
                        <a class="btn" href="#">Ver proyecto</a>
                    </div>
                </div>
            `;
            listaLenguajes.innerHTML = contenidoVideojuegos;
            lista.style.display = 'none';
            listaLenguajes.style.display = 'grid';
        }
    }
    busca.addEventListener('input', buscar);
    selCat.addEventListener('change', cambiarCategoria);
    selTipo.addEventListener('change', cambiarTipo);
    selTec.addEventListener('change', cambiarTecnologia);
    cambiarCategoria();
    buscar();
});
//----------------------------------------//
//--|funcionalidad_paginacion_proyectos|--//
//----------------------------------------//
document.addEventListener('DOMContentLoaded', function () {
    var lista = document.getElementById('plista');
    var listaLenguajes = document.getElementById('plista-lenguajes');
    var busca = document.getElementById('pbusca');
    var selCat = document.getElementById('ptipo');
    var selTipo = document.getElementById('ptp');
    var selTec = document.getElementById('ptec');
    var botones = document.querySelectorAll('#ppag .pag-num');
    var btnPrev = document.querySelector('#ppag .pag-prev');
    var btnNext = document.querySelector('#ppag .pag-next');
    var totalPaginas = botones.length;
    var paginaActual = 1;
    //------------------------------//
    //--|contenido_de_la_pagina_2|--//
    //------------------------------//
    var contenidoPagina2 = `
        <div class="card pc">
            <div class="logo">⚙️</div>
            <h3>Acelerador de Procesos</h3>
            <div class="pc-body">
                <h4>Detalles del proyecto</h4>
                <ul>
                    <li>Registro de procesos con prioridad y estado</li>
                    <li>Tiempo estimado en minutos por proceso</li>
                    <li>5 arreglos con capacidad para 10 procesos</li>
                    <li>Eliminación reorganizando los registros</li>
                </ul>
                <div class="tech">
                    <small>Lenguaje de programación</small>
                    <b>Java</b>
                </div>
                <a class="btn" href="https://github.com/jfpn1920/acelerador_de_procesos" target="_blank">Ver proyecto</a>
            </div>
        </div>
        <div class="card pc">
            <div class="logo">💰</div>
            <h3>Abono salarial</h3>
            <div class="pc-body">
                <h4>Detalles del proyecto</h4>
                <ul>
                    <li>Registro de empleados con salario base y tipo de abono</li>
                    <li>Cálculo del salario final</li>
                    <li>8 arreglos con capacidad para 10 registros</li>
                    <li>Resumen con abonos pendientes, pagados y cancelados</li>
                </ul>
                <div class="tech">
                    <small>Lenguaje de programación</small>
                    <b>Visual Basic .NET</b>
                </div>
                <a class="btn" href="https://github.com/jfpn1920/abono_salarial" target="_blank">Ver proyecto</a>
            </div>
        </div>
        <div class="card pc">
            <div class="logo">❓</div>
            <h3>Proyectos reservados</h3>
            <div class="pc-body">
                <h4>Desarrollo web</h4>
                <ul>
                    <li>Espacio reservado para proyectos web</li>
                    <li>Sitios web modernos</li>
                    <li>Próximamente más detalles</li>
                </ul>
                <div class="tech">
                    <small>Tecnologías</small>
                    <b>Ninguna tecnología</b>
                </div>
                <a class="btn" href="#">Próximamente</a>
            </div>
        </div>
        <div class="card pc">
            <div class="logo">❓</div>
            <h3>Proyectos reservados</h3>
            <div class="pc-body">
                <h4>Desarrollo de juegos</h4>
                <ul>
                    <li>Espacio reservado para videojuegos</li>
                    <li>Creación de juegos retro</li>
                    <li>Próximamente más detalles</li>
                </ul>
                <div class="tech">
                    <small>Herramientas</small>
                    <b>Ninguna tecnología</b>
                </div>
                <a class="btn" href="#">Próximamente</a>
            </div>
        </div>
        <div class="card pc">
            <div class="logo">📅</div>
            <h3>Agenda de Citas</h3>
            <div class="pc-body">
                <h4>Detalles del proyecto</h4>
                <ul>
                    <li>Citas con cliente, fecha, hora y motivo</li>
                    <li>Capacidad para 100 citas en arreglos paralelos</li>
                    <li>Consulta del detalle completo de cada cita</li>
                    <li>Eliminación con confirmación y reorganización de datos</li>
                </ul>
                <div class="tech">
                    <small>Lenguaje de programación</small>
                    <b>PSeInt</b>
                </div>
                <a class="btn" href="https://github.com/jfpn1920/agenda_de_citas" target="_blank">Ver proyecto</a>
            </div>
        </div>
        <div class="card pc">
            <div class="logo">🚗</div>
            <h3>Acumulador de kilómetros</h3>
            <div class="pc-body">
                <h4>Detalles del proyecto</h4>
                <ul>
                    <li>Recorridos con conductor, placa, origen y destino</li>
                    <li>Kilómetros recorridos con valores decimales</li>
                    <li>9 listas paralelas para organizar los datos</li>
                    <li>Estadísticas: acumulado, promedio, mayor y menor recorrido</li>
                </ul>
                <div class="tech">
                    <small>Lenguaje de programación</small>
                    <b>Python</b>
                </div>
                <a class="btn" href="https://github.com/jfpn1920/acumulador_de_kilometros" target="_blank">Ver proyecto</a>
            </div>
        </div>
        <div class="card pc">
            <div class="logo">🚘</div>
            <h3>Acceso Vehicular</h3>
            <div class="pc-body">
                <h4>Detalles del proyecto</h4>
                <ul>
                    <li>Registro de vehículos con placa, marca, modelo y color</li>
                    <li>Propietario, tipo de vehículo y hora de entrada</li>
                    <li>7 arreglos con capacidad para 10 vehículos</li>
                    <li>Búsqueda por ID y eliminación con reorganización de datos</li>
                </ul>
                <div class="tech">
                    <small>Lenguaje de programación</small>
                    <b>Java</b>
                </div>
                <a class="btn" href="https://github.com/jfpn1920/acceso_vehicular" target="_blank">Ver proyecto</a>
            </div>
        </div>
        <div class="card pc">
            <div class="logo">🏘️</div>
            <h3>Acceso Residencial</h3>
            <div class="pc-body">
                <h4>Detalles del proyecto</h4>
                <ul>
                    <li>Registro de accesos con documento, vivienda y vehículo</li>
                    <li>Horas de entrada y salida de cada persona</li>
                    <li>10 arreglos con capacidad para 10 accesos</li>
                    <li>Resumen por tipo de persona y estado del acceso</li>
                </ul>
                <div class="tech">
                    <small>Lenguaje de programación</small>
                    <b>Visual Basic .NET</b>
                </div>
                <a class="btn" href="https://github.com/jfpn1920/acceso_residencial" target="_blank">Ver proyecto</a>
            </div>
        </div>
    `;
    //------------------------------//
    //--|contenido_de_la_pagina_3|--//
    //------------------------------//
    var contenidoPagina3 = `
        <div class="card pc">
            <div class="logo">🏛️</div>
            <h3>Nombre del proyecto</h3>
            <div class="pc-body">
                <h4>Detalles del proyecto</h4>
                <ul>
                    <li>Detalle 1</li>
                    <li>Detalle 2</li>
                    <li>Detalle 3</li>
                    <li>Detalle 4</li>
                </ul>
                <div class="tech">
                    <small>Lenguaje de programación</small>
                    <b>Lenguaje</b>
                </div>
                <a class="btn" href="#">Ver proyecto</a>
            </div>
        </div>
    `;
    //-----------------------------------//
    //--|marcar_la_pagina_seleccionada|--//
    //-----------------------------------//
    function marcarPagina(numero) {
        paginaActual = numero;
        botones.forEach(function (boton, i) {
            if (i + 1 === numero) {
                boton.classList.add('activo');
                boton.setAttribute('aria-current', 'page');
            } 
            else {
                boton.classList.remove('activo');
                boton.removeAttribute('aria-current');
            }
        });
        btnPrev.disabled = (numero === 1);
        btnNext.disabled = (numero === totalPaginas);
    }
    //-----------------------//
    //--|mostrar_contenido|--//
    //-----------------------//
    function irAPagina(numero) {
        if (numero === 1) {
            selCat.value = 'todos';
            selCat.dispatchEvent(new Event('change'));
        } 
        else if (numero === 2) {
            selCat.value = 'todos';
            selTipo.value = 'todos';
            selTec.value = 'todos';
            listaLenguajes.innerHTML = contenidoPagina2;
            lista.style.display = 'none';
            listaLenguajes.style.display = 'grid';
        }
        else if (numero === 3) {
            selCat.value = 'todos';
            selTipo.value = 'todos';
            selTec.value = 'todos';
            listaLenguajes.innerHTML = contenidoPagina3;
            lista.style.display = 'none';
            listaLenguajes.style.display = 'grid';
        }
        marcarPagina(numero);
        busca.dispatchEvent(new Event('input'));
    }
    //--------------------------//
    //--|clics_en_los_botones|--//
    //--------------------------//
    botones.forEach(function (boton, i) {
        boton.addEventListener('click', function () {
            irAPagina(i + 1);
        });
    });
    btnPrev.addEventListener('click', function () {
        if (paginaActual > 1) {
            irAPagina(paginaActual - 1);
        }
    });
    btnNext.addEventListener('click', function () {
        if (paginaActual < totalPaginas) {
            irAPagina(paginaActual + 1);
        }
    });
    selCat.addEventListener('change', function () { marcarPagina(1); });
    selTipo.addEventListener('change', function () { marcarPagina(1); });
    selTec.addEventListener('change', function () { marcarPagina(1); });
    marcarPagina(1);
});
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
            { q: '¿Qué servicios ofrece el ingeniero?', a: 'El ingeniero ofrece lenguajes de programación, desarrollo de sitios web, desarrollo de juegos, paneles de control, mantenimiento y soporte, y proyectos personalizados.', l: ['Ver servicios', '#servicios'] },
            { q: '¿Hace paneles de control?', a: 'Sí. El ingeniero desarrolla sistemas de gestión para controlar inventario, ventas o procesos internos de manera ordenada y eficiente.', l: ['Ver servicios', '#servicios'] },
            { q: '¿Da mantenimiento y soporte?', a: 'Sí. El ingeniero hace correcciones, mejoras y actualizaciones de aplicaciones ya existentes, sin importar si el proyecto lo construyó él u otra persona.', l: ['Ver servicios', '#servicios'] },
            { q: '¿Hace proyectos personalizados?', a: 'Sí. El ingeniero toma la idea del cliente y la desarrolla a la medida, desde el planteamiento inicial hasta un producto funcional.', l: ['Ver servicios', '#servicios'] },
            { q: '¿Acepta proyectos pequeños?', a: 'Sí. El ingeniero trabaja desde ajustes puntuales hasta sistemas completos.' },
            { q: '¿Necesito tener el diseño listo?', a: 'No. Si el cliente no tiene uno, el ingeniero lo ayuda a definirlo como parte del proyecto.' }
        ]},
        { ic: '🧩', t: 'Proyectos y tecnologías', qs: [
            { q: '¿Qué proyectos tiene el ingeniero?', a: 'El ingeniero tiene proyectos en PSeInt (Agenda de contactos), Python (Página web DADIS), Java (Agricultura hidropónica), frontend (Plantilla de comida rápida), backend (Plataforma web gubernamental) y videojuegos (Cartagena Retro). El de Visual Basic llegará pronto.', l: ['Ver proyectos', '#proyectos'] },
            { q: '¿Qué tecnologías maneja?', a: 'Lenguajes: PSeInt, Python, Java y Visual Basic.\nWeb: HTML, CSS, JavaScript, PHP, phpMyAdmin y XAMPP.\nJuegos: GameMaker Studio 2 y Piskel.', l: ['Ver sus habilidades', '#habilidades'] },
            { q: '¿Tiene proyectos web?', a: 'Sí: la Plantilla de comida rápida (HTML, CSS y JavaScript), la Plataforma web gubernamental, donde el ingeniero colaboró con un chatbot integrado (HTML, CSS, JavaScript y PHP), y la Página web DADIS.', l: ['Ver proyectos', '#proyectos'] },
            { q: '¿Tiene videojuegos?', a: 'Sí: Cartagena Retro, un videojuego educativo retro sobre la historia de Cartagena de Indias, hecho por el ingeniero con GameMaker Studio 2 y Piskel.', l: ['Ver proyectos', '#proyectos'] }
        ]},
        { ic: '💰', t: 'Cotización y entrega', qs: [
            { q: '¿Cómo cotiza?', a: 'El ingeniero no maneja precios fijos publicados porque cada proyecto es distinto. El cliente cuenta su idea en el formulario y el ingeniero le da un estimado según el alcance real, sin compromiso.', l: ['Cómo cotiza', '#como-cotizo'] },
            { q: '¿Cómo es el pago?', a: 'El ingeniero lo define junto con el cliente al acordar el alcance, según el tamaño del proyecto.' },
            { q: '¿Cuánto tiempo toma un proyecto?', a: 'Depende del alcance. El ingeniero entrega un estimado de tiempo al definirlo junto con el cliente.' },
            { q: '¿Entrega el código fuente?', a: 'Sí. El cliente recibe el proyecto completo, listo para usar o seguir modificando.' },
            { q: '¿Se pueden pedir cambios después de la entrega?', a: 'Sí, dentro de lo acordado. El ingeniero cotiza aparte los ajustes mayores.' }
        ]},
        { ic: '🤝', t: 'Trabajar con el ingeniero', qs: [
            { q: '¿Quién es el ingeniero?', a: 'Juan Felipe es Ingeniero Informático. Se especializa en desarrollo web y desarrollo de juegos, y disfruta todo el proceso: desde pensar la lógica de una funcionalidad hasta pulir los detalles de la interfaz. Hoy sigue aprendiendo frameworks modernos de frontend.', l: ['Sobre el ingeniero', '#sobre-mi'] },
            { q: '¿Cómo trabaja?', a: 'En cuatro pasos: 1) el cliente le cuenta su idea, 2) definen el alcance y el tiempo, 3) el ingeniero desarrolla el proyecto con avances constantes y 4) entrega y soporte, con ajustes posteriores si hacen falta.', l: ['Cómo trabaja', '#como-trabajo'] },
            { q: '¿Por qué trabajar con él?', a: 'Comunicación constante: el cliente sabe en qué va su proyecto en todo momento.\nAtención al detalle: el ingeniero cuida tanto la lógica como la experiencia final.\nSoluciones a la medida: nada de plantillas genéricas, cada proyecto se adapta.', l: ['Ver por qué', '#por-que'] }
        ]},
        { ic: '📬', t: 'Contacto', qs: [
            { q: '¿Cómo contacto al ingeniero?', a: null, l: ['Ir a Contáctame', '#contactame'] },
            { q: '¿Dónde está ubicado?', a: 'El ingeniero está en Cartagena de Indias, Colombia.', l: ['Ir a Contáctame', '#contactame'] }
        ]}
    ];
    //--------------------------------//
    //--|agregar_un_mensaje_al_chat|--//
    //--------------------------------//
    function add(clase, texto, link) {
        const d = document.createElement('p');
        d.className = 'msg ' + clase;
        d.textContent = texto;
        if (link) {
            const a = document.createElement('a');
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
    setTimeout(() => { if (tip) tip.hidden = true; }, 12000);
    add('bot', '¡Hola! Soy el asistente virtual del portafolio del ingeniero Juan Felipe. Elige un tema y toca la pregunta que quieras resolver: te contaré qué hace el ingeniero y cómo puede ayudarte.');
    menuPrincipal(false);
})();