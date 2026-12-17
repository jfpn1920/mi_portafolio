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
                    <div class="logo">📚</div>
                    <h3>Agenda Académica</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Menú principal de 6 opciones</li>
                            <li>Registro de agenda y exámenes</li>
                            <li>Operaciones CRUD completas</li>
                            <li>Validación de opciones e ID</li>
                        </ul>
                        <div class="tech">
                            <small>Lenguaje de programación</small>
                            <b>PSeInt</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/agenda_academica" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🔗</div>
                    <h3>Acortador de enlaces</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Menú principal de 7 opciones</li>
                            <li>Códigos aleatorios de 6 caracteres</li>
                            <li>Enlaces guardados en un diccionario</li>
                            <li>Estadísticas de los enlaces</li>
                        </ul>
                        <div class="tech">
                            <small>Lenguaje de programación</small>
                            <b>Python</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/acortador_de_enlaces" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🎓</div>
                    <h3>Academia Virtual</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Menú principal de 6 opciones</li>
                            <li>Gestión de hasta 10 estudiantes</li>
                            <li>Datos guardados en 9 arreglos</li>
                            <li>Seguimiento del progreso</li>
                        </ul>
                        <div class="tech">
                            <small>Lenguaje de programación</small>
                            <b>Java</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/academia_virtual" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🔤</div>
                    <h3>Abecedario interactivo</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Menú principal de 7 opciones</li>
                            <li>Arreglo de 27 letras con la ñ</li>
                            <li>Consulta de letras y posiciones</li>
                            <li>Conteo de vocales y consonantes</li>
                        </ul>
                        <div class="tech">
                            <small>Lenguaje de programación</small>
                            <b>Visual Basic .NET</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/abecedario_interactivo" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🗒️</div>
                    <h3>Agenda de Actividades</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Menú principal de 7 opciones</li>
                            <li>Hasta 100 actividades registradas</li>
                            <li>Nombre, fecha y hora de cada actividad</li>
                            <li>Búsqueda y edición por ID</li>
                        </ul>
                        <div class="tech">
                            <small>Lenguaje de programación</small>
                            <b>PSeInt</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/agenda_de_actividades" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🍎</div>
                    <h3>Acumulador de calorías</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de alimentos y cantidades</li>
                            <li>Cálculo del total de calorías</li>
                            <li>Datos organizados en 5 listas paralelas</li>
                            <li>Estadísticas: promedio, mayor y menor consumo</li>
                        </ul>
                        <div class="tech">
                            <small>Lenguaje de programación</small>
                            <b>Python</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/acumulador_de_calorias" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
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
                        <a class="btn" href="https://github.com/jfpn1920/acelerador_de_procesos" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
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
                        <a class="btn" href="https://github.com/jfpn1920/abono_salarial" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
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
                        <a class="btn" href="https://github.com/jfpn1920/agenda_de_citas" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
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
                        <a class="btn" href="https://github.com/jfpn1920/acumulador_de_kilometros" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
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
                        <a class="btn" href="https://github.com/jfpn1920/acceso_vehicular" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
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
                        <a class="btn" href="https://github.com/jfpn1920/acceso_residencial" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">📇</div>
                    <h3>Agenda de Contactos</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Contactos con nombre, teléfono y correo</li>
                            <li>3 arreglos con capacidad para 20 contactos</li>
                            <li>Búsqueda de contactos por nombre</li>
                            <li>Consulta de la información completa de cada contacto</li>
                        </ul>
                        <div class="tech">
                            <small>Lenguaje de programación</small>
                            <b>PSeInt</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/agenda_de_contactos" target="_blank">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🏆</div>
                    <h3>Acumulador de puntos</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Participantes con categoría, fecha y observación</li>
                            <li>Niveles: bronce, plata, oro y platino</li>
                            <li>7 listas paralelas para organizar los datos</li>
                            <li>Estadísticas: acumulado, promedio, mayor y menor puntaje</li>
                        </ul>
                        <div class="tech">
                            <small>Lenguaje de programación</small>
                            <b>Python</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/acumulador_de_puntos" target="_blank">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🐠</div>
                    <h3>Acuario Virtual</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de animales y sus datos</li>
                            <li>Edición de información mediante ID</li>
                            <li>Listado y búsqueda de animales</li>
                            <li>Eliminación y reorganización de registros</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Java</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/acuario_virtual" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🔠</div>
                    <h3>Acrónimos Personales</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Generación automática de acrónimos</li>
                            <li>Registro y edición de acrónimos</li>
                            <li>Búsqueda y listado de registros</li>
                            <li>Resumen de estados y longitudes</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Visual Basic .NET</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/acronimos_personales" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">📅</div>
                    <h3>Agenda de Eventos</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de eventos y sus datos</li>
                            <li>Edición y eliminación de eventos</li>
                            <li>Búsqueda y listado de eventos</li>
                            <li>Consulta de detalles de cada evento</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>PSeInt</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/agenda_de_eventos" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">💰</div>
                    <h3>Acumulador de Ventas</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de ventas y cálculo de importes</li>
                            <li>Edición y eliminación de registros</li>
                            <li>Búsqueda y listado de ventas</li>
                            <li>Estadísticas de ventas acumuladas y promedios</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Python</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/acumulador_de_ventas" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🔄</div>
                    <h3>Adaptador de Formatos</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de formatos y datos de archivos</li>
                            <li>Edición y eliminación de registros</li>
                            <li>Búsqueda y listado de formatos</li>
                            <li>Organización de registros mediante arreglos</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Java</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/adaptador_de_formatos" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">📋</div>
                    <h3>Acta Electrónica</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de actas y datos de reuniones</li>
                            <li>Edición y eliminación de registros</li>
                            <li>Búsqueda y listado de actas</li>
                            <li>Resumen de actas según su estado</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Visual Basic .NET</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/acta_electronica" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">📅</div>
                    <h3>Agenda de Exámenes</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de exámenes con sus datos</li>
                            <li>Edición y eliminación de exámenes</li>
                            <li>Búsqueda y listado de exámenes</li>
                            <li>Consulta de información y detalles de los exámenes</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>PSeInt</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/agenda_de_examenes" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">✈️</div>
                    <h3>Administrador de Aerolíneas</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de vuelos con información de aerolíneas y aviones</li>
                            <li>Edición y eliminación de vuelos registrados</li>
                            <li>Búsqueda y consulta de información de vuelos</li>
                            <li>Listado de vuelos y estadísticas según sus estados</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Python</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/administrador_de_aerolineas" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🎮</div>
                    <h3>Adivinador de Personajes</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Selección aleatoria de personajes para cada partida</li>
                            <li>Pistas sobre la categoría y profesión del personaje</li>
                            <li>Adivinanza del personaje mediante respuestas del jugador</li>
                            <li>Consulta del resultado y estado de la partida</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Java</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/adivinador_de_personajes" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🏢</div>
                    <h3>Actividad Empresarial</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de actividades con responsables y departamentos</li>
                            <li>Edición y eliminación de actividades registradas</li>
                            <li>Búsqueda y listado de actividades empresariales</li>
                            <li>Resumen de actividades según su estado y prioridad</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Visual Basic .NET</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/actividad_empresarial" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">📅</div>
                    <h3>Agenda de Horarios</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de horarios con actividades y responsables</li>
                            <li>Edición de información de horarios registrados</li>
                            <li>Eliminación y reorganización de horarios</li>
                            <li>Listado de horarios con sus datos correspondientes</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>PSeInt</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/agenda_de_horarios" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🐾</div>
                    <h3>Administrador de Animales</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de animales con sus datos y propietarios</li>
                            <li>Edición de información de animales registrados</li>
                            <li>Eliminación de registros con confirmación</li>
                            <li>Búsqueda de animales mediante su identificador</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Python</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/administrador_de_animales" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">✈️</div>
                    <h3>Aeródromo Digital</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de vuelos con información de rutas y aerolíneas</li>
                            <li>Edición de datos de vuelos registrados</li>
                            <li>Listado de vuelos con sus respectivos datos y estados</li>
                            <li>Búsqueda de vuelos mediante su identificador</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Java</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/aerodromo_digital" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🗓️</div>
                    <h3>Actualización de Calendario</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de eventos con fechas, horarios y responsables</li>
                            <li>Edición de información de eventos registrados</li>
                            <li>Listado de eventos con todos sus datos</li>
                            <li>Búsqueda de eventos mediante su identificador</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Visual Basic .NET</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/actualizacion_de_calendario" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">📅</div>
                    <h3>Agenda de Reuniones</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de reuniones con ID automático</li>
                            <li>Edición y actualización de reuniones</li>
                            <li>Eliminación y reorganización de registros</li>
                            <li>Listado y consulta de detalles de reuniones</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>PSeInt</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/agenda_de_reuniones" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">📦</div>
                    <h3>Administrador de Artículos</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de artículos con asignación automática de ID</li>
                            <li>Edición y actualización de datos de artículos</li>
                            <li>Eliminación de registros con confirmación</li>
                            <li>Búsqueda de artículos y estadísticas del inventario</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Python</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/administrador_de_articulos" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">✈️</div>
                    <h3>Aeropuerto Internacional</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de vuelos con asignación automática de ID</li>
                            <li>Edición y actualización de información de vuelos</li>
                            <li>Listado y búsqueda de vuelos registrados</li>
                            <li>Eliminación de vuelos y reorganización de registros</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Java</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/aeropuerto_internacional" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">📚</div>
                    <h3>Adaptación Curricular</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de adaptaciones curriculares con datos de estudiantes</li>
                            <li>Edición y actualización de adaptaciones registradas</li>
                            <li>Búsqueda y listado de adaptaciones curriculares</li>
                            <li>Eliminación de registros y resumen según sus estados</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Visual Basic .NET</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/adaptacion_curricular" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">📝</div>
                    <h3>Agenda de Tareas</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de tareas con asignación automática de ID</li>
                            <li>Edición y actualización de tareas registradas</li>
                            <li>Eliminación de tareas y reorganización de registros</li>
                            <li>Listado de tareas y consulta de sus detalles</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>PSeInt</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/agenda_de_tareas" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">📚</div>
                    <h3>Administrador de Asignaturas</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de asignaturas con asignación automática de ID</li>
                            <li>Edición y actualización de datos de asignaturas</li>
                            <li>Eliminación de asignaturas con confirmación</li>
                            <li>Búsqueda y listado de asignaturas con estadísticas académicas</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Python</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/administrador_de_asignaturas" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">👥</div>
                    <h3>Aforador de Visitantes</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de visitantes con asignación automática de ID</li>
                            <li>Edición y actualización de datos de visitantes</li>
                            <li>Listado de visitantes con sus datos registrados</li>
                            <li>Búsqueda y eliminación de visitantes mediante su identificador</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Java</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/aforador_de_visitantes" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🧮</div>
                    <h3>Adivinanza de Operaciones</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de partidas con operaciones matemáticas y niveles de dificultad</li>
                            <li>Evaluación de respuestas y asignación de puntos según el nivel</li>
                            <li>Edición, búsqueda y eliminación de partidas registradas</li>
                            <li>Listado de partidas y estadísticas de resultados y puntuaciones</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Visual Basic .NET</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/adivinanza_de_operaciones" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">📝</div>
                    <h3>Agenda Personal</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de actividades con asignación automática de ID</li>
                            <li>Edición y actualización de los datos de cada actividad</li>
                            <li>Búsqueda y consulta de actividades mediante su identificador</li>
                            <li>Listado y eliminación de actividades con reorganización de registros</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>PSeInt</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/agenda_personal" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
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
                    <div class="logo">🔑</div>
                    <h3>Sistema de autenticación</h3>
                    <div class="pc-body">
                        <h4>Desarrollo web</h4>
                        <ul>
                            <li>Simulación del registro de usuarios</li>
                            <li>Simulación del inicio de sesión de usuarios</li>
                            <li>Implementación de un flujo básico de autenticación</li>
                            <li>Integración de tecnologías frontend y backend para aplicaciones web</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>HTML, CSS, JavaScript, PHP, phpMyAdmin</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/sistema_de_autenticacion" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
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
                    <div class="logo">🏛️</div>
                    <h3>Historia de Cartagena de Indias</h3>
                    <div class="pc-body">
                        <h4>Desarrollo de juegos</h4>
                        <ul>
                            <li>historia unica de la ciudad</li>
                            <li>muchas aventuras</li>
                            <li>misterios por resolver</li>
                            <li>modalidad o historias diferentes</li>
                        </ul>
                        <div class="tech">
                            <small>Herramientas</small>
                            <b>GameMaker Studio 2, Piskel</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/historia_de_cartagena_de_indias" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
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
                    <div class="logo">📚</div>
                    <h3>Agenda Académica</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Menú principal de 6 opciones</li>
                            <li>Registro de agenda y exámenes</li>
                            <li>Operaciones CRUD completas</li>
                            <li>Validación de opciones e ID</li>
                        </ul>
                        <div class="tech">
                            <small>Lenguaje de programación</small>
                            <b>PSeInt</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/agenda_academica" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🔗</div>
                    <h3>Acortador de enlaces</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Menú principal de 7 opciones</li>
                            <li>Códigos aleatorios de 6 caracteres</li>
                            <li>Enlaces guardados en un diccionario</li>
                            <li>Estadísticas de los enlaces</li>
                        </ul>
                        <div class="tech">
                            <small>Lenguaje de programación</small>
                            <b>Python</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/acortador_de_enlaces" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🎓</div>
                    <h3>Academia Virtual</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Menú principal de 6 opciones</li>
                            <li>Gestión de hasta 10 estudiantes</li>
                            <li>Datos guardados en 9 arreglos</li>
                            <li>Seguimiento del progreso</li>
                        </ul>
                        <div class="tech">
                            <small>Lenguaje de programación</small>
                            <b>Java</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/academia_virtual" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🔤</div>
                    <h3>Abecedario interactivo</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Menú principal de 7 opciones</li>
                            <li>Arreglo de 27 letras con la ñ</li>
                            <li>Consulta de letras y posiciones</li>
                            <li>Conteo de vocales y consonantes</li>
                        </ul>
                        <div class="tech">
                            <small>Lenguaje de programación</small>
                            <b>Visual Basic .NET</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/abecedario_interactivo" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🗒️</div>
                    <h3>Agenda de Actividades</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Menú principal de 7 opciones</li>
                            <li>Hasta 100 actividades registradas</li>
                            <li>Nombre, fecha y hora de cada actividad</li>
                            <li>Búsqueda y edición por ID</li>
                        </ul>
                        <div class="tech">
                            <small>Lenguaje de programación</small>
                            <b>PSeInt</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/agenda_de_actividades" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🍎</div>
                    <h3>Acumulador de calorías</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de alimentos y cantidades</li>
                            <li>Cálculo del total de calorías</li>
                            <li>Datos organizados en 5 listas paralelas</li>
                            <li>Estadísticas: promedio, mayor y menor consumo</li>
                        </ul>
                        <div class="tech">
                            <small>Lenguaje de programación</small>
                            <b>Python</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/acumulador_de_calorias" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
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
                        <a class="btn" href="https://github.com/jfpn1920/acelerador_de_procesos" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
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
                        <a class="btn" href="https://github.com/jfpn1920/abono_salarial" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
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
                        <a class="btn" href="https://github.com/jfpn1920/agenda_de_citas" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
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
                        <a class="btn" href="https://github.com/jfpn1920/acumulador_de_kilometros" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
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
                        <a class="btn" href="https://github.com/jfpn1920/acceso_vehicular" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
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
                        <a class="btn" href="https://github.com/jfpn1920/acceso_residencial" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">📇</div>
                    <h3>Agenda de Contactos</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Contactos con nombre, teléfono y correo</li>
                            <li>3 arreglos con capacidad para 20 contactos</li>
                            <li>Búsqueda de contactos por nombre</li>
                            <li>Consulta de la información completa de cada contacto</li>
                        </ul>
                        <div class="tech">
                            <small>Lenguaje de programación</small>
                            <b>PSeInt</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/agenda_de_contactos" target="_blank">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🏆</div>
                    <h3>Acumulador de puntos</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Participantes con categoría, fecha y observación</li>
                            <li>Niveles: bronce, plata, oro y platino</li>
                            <li>7 listas paralelas para organizar los datos</li>
                            <li>Estadísticas: acumulado, promedio, mayor y menor puntaje</li>
                        </ul>
                        <div class="tech">
                            <small>Lenguaje de programación</small>
                            <b>Python</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/acumulador_de_puntos" target="_blank">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🐠</div>
                    <h3>Acuario Virtual</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de animales y sus datos</li>
                            <li>Edición de información mediante ID</li>
                            <li>Listado y búsqueda de animales</li>
                            <li>Eliminación y reorganización de registros</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Java</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/acuario_virtual" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🔠</div>
                    <h3>Acrónimos Personales</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Generación automática de acrónimos</li>
                            <li>Registro y edición de acrónimos</li>
                            <li>Búsqueda y listado de registros</li>
                            <li>Resumen de estados y longitudes</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Visual Basic .NET</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/acronimos_personales" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">📅</div>
                    <h3>Agenda de Eventos</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de eventos y sus datos</li>
                            <li>Edición y eliminación de eventos</li>
                            <li>Búsqueda y listado de eventos</li>
                            <li>Consulta de detalles de cada evento</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>PSeInt</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/agenda_de_eventos" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">💰</div>
                    <h3>Acumulador de Ventas</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de ventas y cálculo de importes</li>
                            <li>Edición y eliminación de registros</li>
                            <li>Búsqueda y listado de ventas</li>
                            <li>Estadísticas de ventas acumuladas y promedios</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Python</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/acumulador_de_ventas" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🔄</div>
                    <h3>Adaptador de Formatos</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de formatos y datos de archivos</li>
                            <li>Edición y eliminación de registros</li>
                            <li>Búsqueda y listado de formatos</li>
                            <li>Organización de registros mediante arreglos</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Java</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/adaptador_de_formatos" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">📋</div>
                    <h3>Acta Electrónica</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de actas y datos de reuniones</li>
                            <li>Edición y eliminación de registros</li>
                            <li>Búsqueda y listado de actas</li>
                            <li>Resumen de actas según su estado</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Visual Basic .NET</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/acta_electronica" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">📅</div>
                    <h3>Agenda de Exámenes</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de exámenes con sus datos</li>
                            <li>Edición y eliminación de exámenes</li>
                            <li>Búsqueda y listado de exámenes</li>
                            <li>Consulta de información y detalles de los exámenes</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>PSeInt</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/agenda_de_examenes" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">✈️</div>
                    <h3>Administrador de Aerolíneas</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de vuelos con información de aerolíneas y aviones</li>
                            <li>Edición y eliminación de vuelos registrados</li>
                            <li>Búsqueda y consulta de información de vuelos</li>
                            <li>Listado de vuelos y estadísticas según sus estados</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Python</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/administrador_de_aerolineas" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🎮</div>
                    <h3>Adivinador de Personajes</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Selección aleatoria de personajes para cada partida</li>
                            <li>Pistas sobre la categoría y profesión del personaje</li>
                            <li>Adivinanza del personaje mediante respuestas del jugador</li>
                            <li>Consulta del resultado y estado de la partida</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Java</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/adivinador_de_personajes" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🏢</div>
                    <h3>Actividad Empresarial</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de actividades con responsables y departamentos</li>
                            <li>Edición y eliminación de actividades registradas</li>
                            <li>Búsqueda y listado de actividades empresariales</li>
                            <li>Resumen de actividades según su estado y prioridad</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Visual Basic .NET</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/actividad_empresarial" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">📅</div>
                    <h3>Agenda de Horarios</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de horarios con actividades y responsables</li>
                            <li>Edición de información de horarios registrados</li>
                            <li>Eliminación y reorganización de horarios</li>
                            <li>Listado de horarios con sus datos correspondientes</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>PSeInt</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/agenda_de_horarios" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🐾</div>
                    <h3>Administrador de Animales</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de animales con sus datos y propietarios</li>
                            <li>Edición de información de animales registrados</li>
                            <li>Eliminación de registros con confirmación</li>
                            <li>Búsqueda de animales mediante su identificador</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Python</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/administrador_de_animales" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">✈️</div>
                    <h3>Aeródromo Digital</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de vuelos con información de rutas y aerolíneas</li>
                            <li>Edición de datos de vuelos registrados</li>
                            <li>Listado de vuelos con sus respectivos datos y estados</li>
                            <li>Búsqueda de vuelos mediante su identificador</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Java</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/aerodromo_digital" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🗓️</div>
                    <h3>Actualización de Calendario</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de eventos con fechas, horarios y responsables</li>
                            <li>Edición de información de eventos registrados</li>
                            <li>Listado de eventos con todos sus datos</li>
                            <li>Búsqueda de eventos mediante su identificador</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Visual Basic .NET</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/actualizacion_de_calendario" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">📅</div>
                    <h3>Agenda de Reuniones</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de reuniones con ID automático</li>
                            <li>Edición y actualización de reuniones</li>
                            <li>Eliminación y reorganización de registros</li>
                            <li>Listado y consulta de detalles de reuniones</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>PSeInt</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/agenda_de_reuniones" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">📦</div>
                    <h3>Administrador de Artículos</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de artículos con asignación automática de ID</li>
                            <li>Edición y actualización de datos de artículos</li>
                            <li>Eliminación de registros con confirmación</li>
                            <li>Búsqueda de artículos y estadísticas del inventario</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Python</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/administrador_de_articulos" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">✈️</div>
                    <h3>Aeropuerto Internacional</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de vuelos con asignación automática de ID</li>
                            <li>Edición y actualización de información de vuelos</li>
                            <li>Listado y búsqueda de vuelos registrados</li>
                            <li>Eliminación de vuelos y reorganización de registros</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Java</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/aeropuerto_internacional" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">📚</div>
                    <h3>Adaptación Curricular</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de adaptaciones curriculares con datos de estudiantes</li>
                            <li>Edición y actualización de adaptaciones registradas</li>
                            <li>Búsqueda y listado de adaptaciones curriculares</li>
                            <li>Eliminación de registros y resumen según sus estados</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Visual Basic .NET</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/adaptacion_curricular" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">📝</div>
                    <h3>Agenda de Tareas</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de tareas con asignación automática de ID</li>
                            <li>Edición y actualización de tareas registradas</li>
                            <li>Eliminación de tareas y reorganización de registros</li>
                            <li>Listado de tareas y consulta de sus detalles</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>PSeInt</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/agenda_de_tareas" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">📚</div>
                    <h3>Administrador de Asignaturas</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de asignaturas con asignación automática de ID</li>
                            <li>Edición y actualización de datos de asignaturas</li>
                            <li>Eliminación de asignaturas con confirmación</li>
                            <li>Búsqueda y listado de asignaturas con estadísticas académicas</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Python</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/administrador_de_asignaturas" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">👥</div>
                    <h3>Aforador de Visitantes</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de visitantes con asignación automática de ID</li>
                            <li>Edición y actualización de datos de visitantes</li>
                            <li>Listado de visitantes con sus datos registrados</li>
                            <li>Búsqueda y eliminación de visitantes mediante su identificador</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Java</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/aforador_de_visitantes" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🧮</div>
                    <h3>Adivinanza de Operaciones</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de partidas con operaciones matemáticas y niveles de dificultad</li>
                            <li>Evaluación de respuestas y asignación de puntos según el nivel</li>
                            <li>Edición, búsqueda y eliminación de partidas registradas</li>
                            <li>Listado de partidas y estadísticas de resultados y puntuaciones</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Visual Basic .NET</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/adivinanza_de_operaciones" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">📝</div>
                    <h3>Agenda Personal</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de actividades con asignación automática de ID</li>
                            <li>Edición y actualización de los datos de cada actividad</li>
                            <li>Búsqueda y consulta de actividades mediante su identificador</li>
                            <li>Listado y eliminación de actividades con reorganización de registros</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>PSeInt</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/agenda_personal" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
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
                <p class="pvacio">Aún no hay proyectos de este tipo.</p>
            `;
            listaLenguajes.innerHTML = contenidoSitioWeb;
            lista.style.display = 'none';
            listaLenguajes.style.display = 'grid';
        }
        else if (selTipo.value === 'Historias') {
            var contenidoHistorias = `
                <div class="card pc">
                    <div class="logo">🏛️</div>
                    <h3>Historia de Cartagena de Indias</h3>
                    <div class="pc-body">
                        <h4>Desarrollo de juegos</h4>
                        <ul>
                            <li>historia unica de la ciudad</li>
                            <li>muchas aventuras</li>
                            <li>misterios por resolver</li>
                            <li>modalidad o historias diferentes</li>
                        </ul>
                        <div class="tech">
                            <small>Herramientas</small>
                            <b>GameMaker Studio 2, Piskel</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/historia_de_cartagena_de_indias" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
            `;
            listaLenguajes.innerHTML = contenidoHistorias;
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
                    <div class="logo">📚</div>
                    <h3>Agenda Académica</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Menú principal de 6 opciones</li>
                            <li>Registro de agenda y exámenes</li>
                            <li>Operaciones CRUD completas</li>
                            <li>Validación de opciones e ID</li>
                        </ul>
                        <div class="tech">
                            <small>Lenguaje de programación</small>
                            <b>PSeInt</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/agenda_academica" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🗒️</div>
                    <h3>Agenda de Actividades</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Menú principal de 7 opciones</li>
                            <li>Hasta 100 actividades registradas</li>
                            <li>Nombre, fecha y hora de cada actividad</li>
                            <li>Búsqueda y edición por ID</li>
                        </ul>
                        <div class="tech">
                            <small>Lenguaje de programación</small>
                            <b>PSeInt</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/agenda_de_actividades" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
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
                        <a class="btn" href="https://github.com/jfpn1920/agenda_de_citas" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">📇</div>
                    <h3>Agenda de Contactos</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Contactos con nombre, teléfono y correo</li>
                            <li>3 arreglos con capacidad para 20 contactos</li>
                            <li>Búsqueda de contactos por nombre</li>
                            <li>Consulta de la información completa de cada contacto</li>
                        </ul>
                        <div class="tech">
                            <small>Lenguaje de programación</small>
                            <b>PSeInt</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/agenda_de_contactos" target="_blank">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">📅</div>
                    <h3>Agenda de Eventos</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de eventos y sus datos</li>
                            <li>Edición y eliminación de eventos</li>
                            <li>Búsqueda y listado de eventos</li>
                            <li>Consulta de detalles de cada evento</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>PSeInt</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/agenda_de_eventos" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">📅</div>
                    <h3>Agenda de Exámenes</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de exámenes con sus datos</li>
                            <li>Edición y eliminación de exámenes</li>
                            <li>Búsqueda y listado de exámenes</li>
                            <li>Consulta de información y detalles de los exámenes</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>PSeInt</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/agenda_de_examenes" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">📅</div>
                    <h3>Agenda de Horarios</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de horarios con actividades y responsables</li>
                            <li>Edición de información de horarios registrados</li>
                            <li>Eliminación y reorganización de horarios</li>
                            <li>Listado de horarios con sus datos correspondientes</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>PSeInt</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/agenda_de_horarios" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">📅</div>
                    <h3>Agenda de Reuniones</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de reuniones con ID automático</li>
                            <li>Edición y actualización de reuniones</li>
                            <li>Eliminación y reorganización de registros</li>
                            <li>Listado y consulta de detalles de reuniones</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>PSeInt</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/agenda_de_reuniones" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">📝</div>
                    <h3>Agenda de Tareas</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de tareas con asignación automática de ID</li>
                            <li>Edición y actualización de tareas registradas</li>
                            <li>Eliminación de tareas y reorganización de registros</li>
                            <li>Listado de tareas y consulta de sus detalles</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>PSeInt</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/agenda_de_tareas" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">📝</div>
                    <h3>Agenda Personal</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de actividades con asignación automática de ID</li>
                            <li>Edición y actualización de los datos de cada actividad</li>
                            <li>Búsqueda y consulta de actividades mediante su identificador</li>
                            <li>Listado y eliminación de actividades con reorganización de registros</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>PSeInt</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/agenda_personal" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
            `;
            listaLenguajes.innerHTML = contenidoPseint;
            lista.style.display = 'none';
            listaLenguajes.style.display = 'grid';
        }
        else if (selTec.value === 'Python') {
            selTipo.value = 'todos';
            listaLenguajes.innerHTML = `
                <div class="card pc">
                    <div class="logo">🔗</div>
                    <h3>Acortador de enlaces</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Menú principal de 7 opciones</li>
                            <li>Códigos aleatorios de 6 caracteres</li>
                            <li>Enlaces guardados en un diccionario</li>
                            <li>Estadísticas de los enlaces</li>
                        </ul>
                        <div class="tech">
                            <small>Lenguaje de programación</small>
                            <b>Python</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/acortador_de_enlaces" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🍎</div>
                    <h3>Acumulador de calorías</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de alimentos y cantidades</li>
                            <li>Cálculo del total de calorías</li>
                            <li>Datos organizados en 5 listas paralelas</li>
                            <li>Estadísticas: promedio, mayor y menor consumo</li>
                        </ul>
                        <div class="tech">
                            <small>Lenguaje de programación</small>
                            <b>Python</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/acumulador_de_calorias" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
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
                        <a class="btn" href="https://github.com/jfpn1920/acumulador_de_kilometros" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🏆</div>
                    <h3>Acumulador de puntos</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Participantes con categoría, fecha y observación</li>
                            <li>Niveles: bronce, plata, oro y platino</li>
                            <li>7 listas paralelas para organizar los datos</li>
                            <li>Estadísticas: acumulado, promedio, mayor y menor puntaje</li>
                        </ul>
                        <div class="tech">
                            <small>Lenguaje de programación</small>
                            <b>Python</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/acumulador_de_puntos" target="_blank">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">💰</div>
                    <h3>Acumulador de Ventas</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de ventas y cálculo de importes</li>
                            <li>Edición y eliminación de registros</li>
                            <li>Búsqueda y listado de ventas</li>
                            <li>Estadísticas de ventas acumuladas y promedios</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Python</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/acumulador_de_ventas" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">✈️</div>
                    <h3>Administrador de Aerolíneas</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de vuelos con información de aerolíneas y aviones</li>
                            <li>Edición y eliminación de vuelos registrados</li>
                            <li>Búsqueda y consulta de información de vuelos</li>
                            <li>Listado de vuelos y estadísticas según sus estados</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Python</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/administrador_de_aerolineas" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🐾</div>
                    <h3>Administrador de Animales</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de animales con sus datos y propietarios</li>
                            <li>Edición de información de animales registrados</li>
                            <li>Eliminación de registros con confirmación</li>
                            <li>Búsqueda de animales mediante su identificador</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Python</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/administrador_de_animales" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">📦</div>
                    <h3>Administrador de Artículos</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de artículos con asignación automática de ID</li>
                            <li>Edición y actualización de datos de artículos</li>
                            <li>Eliminación de registros con confirmación</li>
                            <li>Búsqueda de artículos y estadísticas del inventario</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Python</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/administrador_de_articulos" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">📚</div>
                    <h3>Administrador de Asignaturas</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de asignaturas con asignación automática de ID</li>
                            <li>Edición y actualización de datos de asignaturas</li>
                            <li>Eliminación de asignaturas con confirmación</li>
                            <li>Búsqueda y listado de asignaturas con estadísticas académicas</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Python</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/administrador_de_asignaturas" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
            `;
            lista.style.display = 'none';
            listaLenguajes.style.display = 'grid';
        }
        else if (selTec.value === 'Java') {
            selTipo.value = 'todos';
            var contenidoJava = `
                <div class="card pc">
                    <div class="logo">🎓</div>
                    <h3>Academia Virtual</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Menú principal de 6 opciones</li>
                            <li>Gestión de hasta 10 estudiantes</li>
                            <li>Datos guardados en 9 arreglos</li>
                            <li>Seguimiento del progreso</li>
                        </ul>
                        <div class="tech">
                            <small>Lenguaje de programación</small>
                            <b>Java</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/academia_virtual" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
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
                        <a class="btn" href="https://github.com/jfpn1920/acelerador_de_procesos" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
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
                        <a class="btn" href="https://github.com/jfpn1920/acceso_vehicular" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🐠</div>
                    <h3>Acuario Virtual</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de animales y sus datos</li>
                            <li>Edición de información mediante ID</li>
                            <li>Listado y búsqueda de animales</li>
                            <li>Eliminación y reorganización de registros</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Java</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/acuario_virtual" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🔄</div>
                    <h3>Adaptador de Formatos</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de formatos y datos de archivos</li>
                            <li>Edición y eliminación de registros</li>
                            <li>Búsqueda y listado de formatos</li>
                            <li>Organización de registros mediante arreglos</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Java</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/adaptador_de_formatos" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🎮</div>
                    <h3>Adivinador de Personajes</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Selección aleatoria de personajes para cada partida</li>
                            <li>Pistas sobre la categoría y profesión del personaje</li>
                            <li>Adivinanza del personaje mediante respuestas del jugador</li>
                            <li>Consulta del resultado y estado de la partida</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Java</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/adivinador_de_personajes" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">✈️</div>
                    <h3>Aeródromo Digital</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de vuelos con información de rutas y aerolíneas</li>
                            <li>Edición de datos de vuelos registrados</li>
                            <li>Listado de vuelos con sus respectivos datos y estados</li>
                            <li>Búsqueda de vuelos mediante su identificador</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Java</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/aerodromo_digital" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">✈️</div>
                    <h3>Aeropuerto Internacional</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de vuelos con asignación automática de ID</li>
                            <li>Edición y actualización de información de vuelos</li>
                            <li>Listado y búsqueda de vuelos registrados</li>
                            <li>Eliminación de vuelos y reorganización de registros</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Java</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/aeropuerto_internacional" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">👥</div>
                    <h3>Aforador de Visitantes</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de visitantes con asignación automática de ID</li>
                            <li>Edición y actualización de datos de visitantes</li>
                            <li>Listado de visitantes con sus datos registrados</li>
                            <li>Búsqueda y eliminación de visitantes mediante su identificador</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Java</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/aforador_de_visitantes" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
            `;
            listaLenguajes.innerHTML = contenidoJava;
            lista.style.display = 'none';
            listaLenguajes.style.display = 'grid';
        }
        else if (selTec.value === 'Visual Basic') {
            selTipo.value = 'todos';
            listaLenguajes.innerHTML = `
                <div class="card pc">
                    <div class="logo">🔤</div>
                    <h3>Abecedario interactivo</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Menú principal de 7 opciones</li>
                            <li>Arreglo de 27 letras con la ñ</li>
                            <li>Consulta de letras y posiciones</li>
                            <li>Conteo de vocales y consonantes</li>
                        </ul>
                        <div class="tech">
                            <small>Lenguaje de programación</small>
                            <b>Visual Basic .NET</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/abecedario_interactivo" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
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
                        <a class="btn" href="https://github.com/jfpn1920/abono_salarial" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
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
                        <a class="btn" href="https://github.com/jfpn1920/acceso_residencial" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🔠</div>
                    <h3>Acrónimos Personales</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Generación automática de acrónimos</li>
                            <li>Registro y edición de acrónimos</li>
                            <li>Búsqueda y listado de registros</li>
                            <li>Resumen de estados y longitudes</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Visual Basic .NET</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/acronimos_personales" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">📋</div>
                    <h3>Acta Electrónica</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de actas y datos de reuniones</li>
                            <li>Edición y eliminación de registros</li>
                            <li>Búsqueda y listado de actas</li>
                            <li>Resumen de actas según su estado</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Visual Basic .NET</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/acta_electronica" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🏢</div>
                    <h3>Actividad Empresarial</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de actividades con responsables y departamentos</li>
                            <li>Edición y eliminación de actividades registradas</li>
                            <li>Búsqueda y listado de actividades empresariales</li>
                            <li>Resumen de actividades según su estado y prioridad</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Visual Basic .NET</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/actividad_empresarial" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🗓️</div>
                    <h3>Actualización de Calendario</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de eventos con fechas, horarios y responsables</li>
                            <li>Edición de información de eventos registrados</li>
                            <li>Listado de eventos con todos sus datos</li>
                            <li>Búsqueda de eventos mediante su identificador</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Visual Basic .NET</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/actualizacion_de_calendario" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">📚</div>
                    <h3>Adaptación Curricular</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de adaptaciones curriculares con datos de estudiantes</li>
                            <li>Edición y actualización de adaptaciones registradas</li>
                            <li>Búsqueda y listado de adaptaciones curriculares</li>
                            <li>Eliminación de registros y resumen según sus estados</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Visual Basic .NET</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/adaptacion_curricular" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
                <div class="card pc">
                    <div class="logo">🧮</div>
                    <h3>Adivinanza de Operaciones</h3>
                    <div class="pc-body">
                        <h4>Detalles del proyecto</h4>
                        <ul>
                            <li>Registro de partidas con operaciones matemáticas y niveles de dificultad</li>
                            <li>Evaluación de respuestas y asignación de puntos según el nivel</li>
                            <li>Edición, búsqueda y eliminación de partidas registradas</li>
                            <li>Listado de partidas y estadísticas de resultados y puntuaciones</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>Visual Basic .NET</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/adivinanza_de_operaciones" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
            `;
            lista.style.display = 'none';
            listaLenguajes.style.display = 'grid';
        }
        else if (selTec.value === 'Full Stack') {
            selTipo.value = 'todos';
            listaLenguajes.innerHTML = `
                <div class="card pc">
                    <div class="logo">🔑</div>
                    <h3>Sistema de autenticación</h3>
                    <div class="pc-body">
                        <h4>Desarrollo web</h4>
                        <ul>
                            <li>Simulación del registro de usuarios</li>
                            <li>Simulación del inicio de sesión de usuarios</li>
                            <li>Implementación de un flujo básico de autenticación</li>
                            <li>Integración de tecnologías frontend y backend para aplicaciones web</li>
                        </ul>
                        <div class="tech">
                            <small>Tecnologías</small>
                            <b>HTML, CSS, JavaScript, PHP, phpMyAdmin</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/sistema_de_autenticacion" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
            `;
            lista.style.display = 'none';
            listaLenguajes.style.display = 'grid';
        }
        else if (selTec.value === 'GameMaker Studio 2') {
            selTipo.value = 'todos';
            var contenidoGameMaker = `
                <div class="card pc">
                    <div class="logo">🏛️</div>
                    <h3>Historia de Cartagena de Indias</h3>
                    <div class="pc-body">
                        <h4>Desarrollo de juegos</h4>
                        <ul>
                            <li>historia unica de la ciudad</li>
                            <li>muchas aventuras</li>
                            <li>misterios por resolver</li>
                            <li>modalidad o historias diferentes</li>
                        </ul>
                        <div class="tech">
                            <small>Herramientas</small>
                            <b>GameMaker Studio 2, Piskel</b>
                        </div>
                        <a class="btn" href="https://github.com/jfpn1920/historia_de_cartagena_de_indias" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
                    </div>
                </div>
            `;
            listaLenguajes.innerHTML = contenidoGameMaker;
            lista.style.display = 'none';
            listaLenguajes.style.display = 'grid';
        }
    }
    busca.addEventListener('input', buscar);
    selCat.addEventListener('change', cambiarCategoria);
    selTipo.addEventListener('change', cambiarTipo);
    selTec.addEventListener('change', cambiarTecnologia);
    //-----------------------------------//
    //--|cargar_filtro_desde_la_url|--//
    //-----------------------------------//
    var parametrosURL = new URLSearchParams(window.location.search);
    var tecnologiaURL = parametrosURL.get('tec');
    if (tecnologiaURL) {
        var opcionTecnologia = Array.from(selTec.options).some(function (opcion) {
            return opcion.value === tecnologiaURL;
        });
        if (opcionTecnologia) {
            selCat.value = 'todos';
            selTipo.value = 'todos';
            selTec.value = tecnologiaURL;
            cambiarTecnologia();
        }
        else {
            cambiarCategoria();
        }
    }
    else {
        cambiarCategoria();
    }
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
    var contenidoPagina1 = lista.innerHTML;
    //------------------------------//
    //--|contenido_de_la_pagina_2|--//
    //------------------------------//
    var contenidoPagina2 = `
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
            <div class="logo">📇</div>
            <h3>Agenda de Contactos</h3>
            <div class="pc-body">
                <h4>Detalles del proyecto</h4>
                <ul>
                    <li>Contactos con nombre, teléfono y correo</li>
                    <li>3 arreglos con capacidad para 20 contactos</li>
                    <li>Búsqueda de contactos por nombre</li>
                    <li>Consulta de la información completa de cada contacto</li>
                </ul>
                <div class="tech">
                    <small>Lenguaje de programación</small>
                    <b>PSeInt</b>
                </div>
                <a class="btn" href="https://github.com/jfpn1920/agenda_de_contactos" target="_blank">Ver proyecto</a>
            </div>
        </div>
        <div class="card pc">
            <div class="logo">🏆</div>
            <h3>Acumulador de puntos</h3>
            <div class="pc-body">
                <h4>Detalles del proyecto</h4>
                <ul>
                    <li>Participantes con categoría, fecha y observación</li>
                    <li>Niveles: bronce, plata, oro y platino</li>
                    <li>7 listas paralelas para organizar los datos</li>
                    <li>Estadísticas: acumulado, promedio, mayor y menor puntaje</li>
                </ul>
                <div class="tech">
                    <small>Lenguaje de programación</small>
                    <b>Python</b>
                </div>
                <a class="btn" href="https://github.com/jfpn1920/acumulador_de_puntos" target="_blank">Ver proyecto</a>
            </div>
        </div>
        <div class="card pc">
            <div class="logo">🐠</div>
            <h3>Acuario Virtual</h3>
            <div class="pc-body">
                <h4>Detalles del proyecto</h4>
                <ul>
                    <li>Registro de animales y sus datos</li>
                    <li>Edición de información mediante ID</li>
                    <li>Listado y búsqueda de animales</li>
                    <li>Eliminación y reorganización de registros</li>
                </ul>
                <div class="tech">
                    <small>Tecnologías</small>
                    <b>Java</b>
                </div>
                <a class="btn" href="https://github.com/jfpn1920/acuario_virtual" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
            </div>
        </div>
        <div class="card pc">
            <div class="logo">🔠</div>
            <h3>Acrónimos Personales</h3>
            <div class="pc-body">
                <h4>Detalles del proyecto</h4>
                <ul>
                    <li>Generación automática de acrónimos</li>
                    <li>Registro y edición de acrónimos</li>
                    <li>Búsqueda y listado de registros</li>
                    <li>Resumen de estados y longitudes</li>
                </ul>
                <div class="tech">
                    <small>Tecnologías</small>
                    <b>Visual Basic .NET</b>
                </div>
                <a class="btn" href="https://github.com/jfpn1920/acronimos_personales" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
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
            <h3>Agenda de Eventos</h3>
            <div class="pc-body">
                <h4>Detalles del proyecto</h4>
                <ul>
                    <li>Registro de eventos y sus datos</li>
                    <li>Edición y eliminación de eventos</li>
                    <li>Búsqueda y listado de eventos</li>
                    <li>Consulta de detalles de cada evento</li>
                </ul>
                <div class="tech">
                    <small>Tecnologías</small>
                    <b>PSeInt</b>
                </div>
                <a class="btn" href="https://github.com/jfpn1920/agenda_de_eventos" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
            </div>
        </div>
        <div class="card pc">
            <div class="logo">💰</div>
            <h3>Acumulador de Ventas</h3>
            <div class="pc-body">
                <h4>Detalles del proyecto</h4>
                <ul>
                    <li>Registro de ventas y cálculo de importes</li>
                    <li>Edición y eliminación de registros</li>
                    <li>Búsqueda y listado de ventas</li>
                    <li>Estadísticas de ventas acumuladas y promedios</li>
                </ul>
                <div class="tech">
                    <small>Tecnologías</small>
                    <b>Python</b>
                </div>
                <a class="btn" href="https://github.com/jfpn1920/acumulador_de_ventas" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
            </div>
        </div>
        <div class="card pc">
            <div class="logo">🔄</div>
            <h3>Adaptador de Formatos</h3>
            <div class="pc-body">
                <h4>Detalles del proyecto</h4>
                <ul>
                    <li>Registro de formatos y datos de archivos</li>
                    <li>Edición y eliminación de registros</li>
                    <li>Búsqueda y listado de formatos</li>
                    <li>Organización de registros mediante arreglos</li>
                </ul>
                <div class="tech">
                    <small>Tecnologías</small>
                    <b>Java</b>
                </div>
                <a class="btn" href="https://github.com/jfpn1920/adaptador_de_formatos" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
            </div>
        </div>
        <div class="card pc">
            <div class="logo">📋</div>
            <h3>Acta Electrónica</h3>
            <div class="pc-body">
                <h4>Detalles del proyecto</h4>
                <ul>
                    <li>Registro de actas y datos de reuniones</li>
                    <li>Edición y eliminación de registros</li>
                    <li>Búsqueda y listado de actas</li>
                    <li>Resumen de actas según su estado</li>
                </ul>
                <div class="tech">
                    <small>Tecnologías</small>
                    <b>Visual Basic .NET</b>
                </div>
                <a class="btn" href="https://github.com/jfpn1920/acta_electronica" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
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
            <h3>Agenda de Exámenes</h3>
            <div class="pc-body">
                <h4>Detalles del proyecto</h4>
                <ul>
                    <li>Registro de exámenes con sus datos</li>
                    <li>Edición y eliminación de exámenes</li>
                    <li>Búsqueda y listado de exámenes</li>
                    <li>Consulta de información y detalles de los exámenes</li>
                </ul>
                <div class="tech">
                    <small>Tecnologías</small>
                    <b>PSeInt</b>
                </div>
                <a class="btn" href="https://github.com/jfpn1920/agenda_de_examenes" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
            </div>
        </div>
        <div class="card pc">
            <div class="logo">✈️</div>
            <h3>Administrador de Aerolíneas</h3>
            <div class="pc-body">
                <h4>Detalles del proyecto</h4>
                <ul>
                    <li>Registro de vuelos con información de aerolíneas y aviones</li>
                    <li>Edición y eliminación de vuelos registrados</li>
                    <li>Búsqueda y consulta de información de vuelos</li>
                    <li>Listado de vuelos y estadísticas según sus estados</li>
                </ul>
                <div class="tech">
                    <small>Tecnologías</small>
                    <b>Python</b>
                </div>
                <a class="btn" href="https://github.com/jfpn1920/administrador_de_aerolineas" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
            </div>
        </div>
    `;
    //------------------------------//
    //--|contenido_de_la_pagina_3|--//
    //------------------------------//
    var contenidoPagina3 = `
        <div class="card pc">
            <div class="logo">🎮</div>
            <h3>Adivinador de Personajes</h3>
            <div class="pc-body">
                <h4>Detalles del proyecto</h4>
                <ul>
                    <li>Selección aleatoria de personajes para cada partida</li>
                    <li>Pistas sobre la categoría y profesión del personaje</li>
                    <li>Adivinanza del personaje mediante respuestas del jugador</li>
                    <li>Consulta del resultado y estado de la partida</li>
                </ul>
                <div class="tech">
                    <small>Tecnologías</small>
                    <b>Java</b>
                </div>
                <a class="btn" href="https://github.com/jfpn1920/adivinador_de_personajes" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
            </div>
        </div>
        <div class="card pc">
            <div class="logo">🏢</div>
            <h3>Actividad Empresarial</h3>
            <div class="pc-body">
                <h4>Detalles del proyecto</h4>
                <ul>
                    <li>Registro de actividades con responsables y departamentos</li>
                    <li>Edición y eliminación de actividades registradas</li>
                    <li>Búsqueda y listado de actividades empresariales</li>
                    <li>Resumen de actividades según su estado y prioridad</li>
                </ul>
                <div class="tech">
                    <small>Tecnologías</small>
                    <b>Visual Basic .NET</b>
                </div>
                <a class="btn" href="https://github.com/jfpn1920/actividad_empresarial" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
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
            <h3>Agenda de Horarios</h3>
            <div class="pc-body">
                <h4>Detalles del proyecto</h4>
                <ul>
                    <li>Registro de horarios con actividades y responsables</li>
                    <li>Edición de información de horarios registrados</li>
                    <li>Eliminación y reorganización de horarios</li>
                    <li>Listado de horarios con sus datos correspondientes</li>
                </ul>
                <div class="tech">
                    <small>Tecnologías</small>
                    <b>PSeInt</b>
                </div>
                <a class="btn" href="https://github.com/jfpn1920/agenda_de_horarios" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
            </div>
        </div>
        <div class="card pc">
            <div class="logo">🐾</div>
            <h3>Administrador de Animales</h3>
            <div class="pc-body">
                <h4>Detalles del proyecto</h4>
                <ul>
                    <li>Registro de animales con sus datos y propietarios</li>
                    <li>Edición de información de animales registrados</li>
                    <li>Eliminación de registros con confirmación</li>
                    <li>Búsqueda de animales mediante su identificador</li>
                </ul>
                <div class="tech">
                    <small>Tecnologías</small>
                    <b>Python</b>
                </div>
                <a class="btn" href="https://github.com/jfpn1920/administrador_de_animales" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
            </div>
        </div>
        <div class="card pc">
            <div class="logo">✈️</div>
            <h3>Aeródromo Digital</h3>
            <div class="pc-body">
                <h4>Detalles del proyecto</h4>
                <ul>
                    <li>Registro de vuelos con información de rutas y aerolíneas</li>
                    <li>Edición de datos de vuelos registrados</li>
                    <li>Listado de vuelos con sus respectivos datos y estados</li>
                    <li>Búsqueda de vuelos mediante su identificador</li>
                </ul>
                <div class="tech">
                    <small>Tecnologías</small>
                    <b>Java</b>
                </div>
                <a class="btn" href="https://github.com/jfpn1920/aerodromo_digital" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
            </div>
        </div>
        <div class="card pc">
            <div class="logo">🗓️</div>
            <h3>Actualización de Calendario</h3>
            <div class="pc-body">
                <h4>Detalles del proyecto</h4>
                <ul>
                    <li>Registro de eventos con fechas, horarios y responsables</li>
                    <li>Edición de información de eventos registrados</li>
                    <li>Listado de eventos con todos sus datos</li>
                    <li>Búsqueda de eventos mediante su identificador</li>
                </ul>
                <div class="tech">
                    <small>Tecnologías</small>
                    <b>Visual Basic .NET</b>
                </div>
                <a class="btn" href="https://github.com/jfpn1920/actualizacion_de_calendario" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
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
            <h3>Agenda de Reuniones</h3>
            <div class="pc-body">
                <h4>Detalles del proyecto</h4>
                <ul>
                    <li>Registro de reuniones con ID automático</li>
                    <li>Edición y actualización de reuniones</li>
                    <li>Eliminación y reorganización de registros</li>
                    <li>Listado y consulta de detalles de reuniones</li>
                </ul>
                <div class="tech">
                    <small>Tecnologías</small>
                    <b>PSeInt</b>
                </div>
                <a class="btn" href="https://github.com/jfpn1920/agenda_de_reuniones" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
            </div>
        </div>
        <div class="card pc">
            <div class="logo">📦</div>
            <h3>Administrador de Artículos</h3>
            <div class="pc-body">
                <h4>Detalles del proyecto</h4>
                <ul>
                    <li>Registro de artículos con asignación automática de ID</li>
                    <li>Edición y actualización de datos de artículos</li>
                    <li>Eliminación de registros con confirmación</li>
                    <li>Búsqueda de artículos y estadísticas del inventario</li>
                </ul>
                <div class="tech">
                    <small>Tecnologías</small>
                    <b>Python</b>
                </div>
                <a class="btn" href="https://github.com/jfpn1920/administrador_de_articulos" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
            </div>
        </div>
        <div class="card pc">
            <div class="logo">✈️</div>
            <h3>Aeropuerto Internacional</h3>
            <div class="pc-body">
                <h4>Detalles del proyecto</h4>
                <ul>
                    <li>Registro de vuelos con asignación automática de ID</li>
                    <li>Edición y actualización de información de vuelos</li>
                    <li>Listado y búsqueda de vuelos registrados</li>
                    <li>Eliminación de vuelos y reorganización de registros</li>
                </ul>
                <div class="tech">
                    <small>Tecnologías</small>
                    <b>Java</b>
                </div>
                <a class="btn" href="https://github.com/jfpn1920/aeropuerto_internacional" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
            </div>
        </div>
        <div class="card pc">
            <div class="logo">📚</div>
            <h3>Adaptación Curricular</h3>
            <div class="pc-body">
                <h4>Detalles del proyecto</h4>
                <ul>
                    <li>Registro de adaptaciones curriculares con datos de estudiantes</li>
                    <li>Edición y actualización de adaptaciones registradas</li>
                    <li>Búsqueda y listado de adaptaciones curriculares</li>
                    <li>Eliminación de registros y resumen según sus estados</li>
                </ul>
                <div class="tech">
                    <small>Tecnologías</small>
                    <b>Visual Basic .NET</b>
                </div>
                <a class="btn" href="https://github.com/jfpn1920/adaptacion_curricular" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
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
    `;
    //------------------------------//
    //--|contenido_de_la_pagina_4|--//
    //------------------------------//
    var contenidoPagina4 = `
        <div class="card pc">
            <div class="logo">📝</div>
            <h3>Agenda de Tareas</h3>
            <div class="pc-body">
                <h4>Detalles del proyecto</h4>
                <ul>
                    <li>Registro de tareas con asignación automática de ID</li>
                    <li>Edición y actualización de tareas registradas</li>
                    <li>Eliminación de tareas y reorganización de registros</li>
                    <li>Listado de tareas y consulta de sus detalles</li>
                </ul>
                <div class="tech">
                    <small>Tecnologías</small>
                    <b>PSeInt</b>
                </div>
                <a class="btn" href="https://github.com/jfpn1920/agenda_de_tareas" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
            </div>
        </div>
        <div class="card pc">
            <div class="logo">📚</div>
            <h3>Administrador de Asignaturas</h3>
            <div class="pc-body">
                <h4>Detalles del proyecto</h4>
                <ul>
                    <li>Registro de asignaturas con asignación automática de ID</li>
                    <li>Edición y actualización de datos de asignaturas</li>
                    <li>Eliminación de asignaturas con confirmación</li>
                    <li>Búsqueda y listado de asignaturas con estadísticas académicas</li>
                </ul>
                <div class="tech">
                    <small>Tecnologías</small>
                    <b>Python</b>
                </div>
                <a class="btn" href="https://github.com/jfpn1920/administrador_de_asignaturas" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
            </div>
        </div>
        <div class="card pc">
            <div class="logo">👥</div>
            <h3>Aforador de Visitantes</h3>
            <div class="pc-body">
                <h4>Detalles del proyecto</h4>
                <ul>
                    <li>Registro de visitantes con asignación automática de ID</li>
                    <li>Edición y actualización de datos de visitantes</li>
                    <li>Listado de visitantes con sus datos registrados</li>
                    <li>Búsqueda y eliminación de visitantes mediante su identificador</li>
                </ul>
                <div class="tech">
                    <small>Tecnologías</small>
                    <b>Java</b>
                </div>
                <a class="btn" href="https://github.com/jfpn1920/aforador_de_visitantes" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
            </div>
        </div>
        <div class="card pc">
            <div class="logo">🧮</div>
            <h3>Adivinanza de Operaciones</h3>
            <div class="pc-body">
                <h4>Detalles del proyecto</h4>
                <ul>
                    <li>Registro de partidas con operaciones matemáticas y niveles de dificultad</li>
                    <li>Evaluación de respuestas y asignación de puntos según el nivel</li>
                    <li>Edición, búsqueda y eliminación de partidas registradas</li>
                    <li>Listado de partidas y estadísticas de resultados y puntuaciones</li>
                </ul>
                <div class="tech">
                    <small>Tecnologías</small>
                    <b>Visual Basic .NET</b>
                </div>
                <a class="btn" href="https://github.com/jfpn1920/adivinanza_de_operaciones" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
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
            <div class="logo">📝</div>
            <h3>Agenda Personal</h3>
            <div class="pc-body">
                <h4>Detalles del proyecto</h4>
                <ul>
                    <li>Registro de actividades con asignación automática de ID</li>
                    <li>Edición y actualización de los datos de cada actividad</li>
                    <li>Búsqueda y consulta de actividades mediante su identificador</li>
                    <li>Listado y eliminación de actividades con reorganización de registros</li>
                </ul>
                <div class="tech">
                    <small>Tecnologías</small>
                    <b>PSeInt</b>
                </div>
                <a class="btn" href="https://github.com/jfpn1920/agenda_personal" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
            </div>
        </div>
    `;
    //------------------------------------------//
    //--|busqueda_global_de_barra_de_busqueda|--//
    //------------------------------------------//
    function buscarProyectos() {
        var texto = busca.value.toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .trim();
        if (texto === '') {
            if (paginaActual === 1) {
                lista.style.display = 'grid';
                listaLenguajes.style.display = 'none';
            }
            else if (paginaActual === 2) {
                listaLenguajes.innerHTML = contenidoPagina2;
                lista.style.display = 'none';
                listaLenguajes.style.display = 'grid';
            }
            else if (paginaActual === 3) {
                listaLenguajes.innerHTML = contenidoPagina3;
                lista.style.display = 'none';
                listaLenguajes.style.display = 'grid';
            }
            else if (paginaActual === 4) {
                listaLenguajes.innerHTML = contenidoPagina4;
                lista.style.display = 'none';
                listaLenguajes.style.display = 'grid';
            }
            return;
        }
        var paginas = [
            contenidoPagina1,
            contenidoPagina2,
            contenidoPagina3,
            contenidoPagina4
        ];
        var resultados = [];
        paginas.forEach(function (contenido) {
            var temporal = document.createElement('div');
            temporal.innerHTML = contenido;
            temporal.querySelectorAll('.pc').forEach(function (tarjeta) {
                var contenidoTarjeta = tarjeta.textContent.toLowerCase()
                    .normalize('NFD')
                    .replace(/[\u0300-\u036f]/g, '')
                    .trim();
                if (contenidoTarjeta.includes(texto)) {
                    resultados.push(tarjeta.outerHTML);
                }
            });
        });
        listaLenguajes.innerHTML = resultados.length > 0
            ? resultados.join('')
            : '<p class="pvacio">No se encontraron proyectos.</p>';
        lista.style.display = 'none';
        listaLenguajes.style.display = 'grid';
    }
    busca.addEventListener('input', buscarProyectos);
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
        if (busca.value.trim() !== '') {
            busca.value = '';
        }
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
        else if (numero === 4) {
            selCat.value = 'todos';
            selTipo.value = 'todos';
            selTec.value = 'todos';
            listaLenguajes.innerHTML = contenidoPagina4;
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
    selCat.addEventListener('change', function () {
        marcarPagina(1);
    });
    selTipo.addEventListener('change', function () {
        marcarPagina(1);
    });
    selTec.addEventListener('change', function () {
        marcarPagina(1);
    });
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