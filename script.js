//----------------------------------//
//--|funcionalidad_barra_de_carga|--//
//----------------------------------//
var progreso1 = document.getElementById('progreso1');
var progreso2 = document.getElementById('progreso2');
var etiqueta2 = document.getElementById('etiqueta2');
var columna3 = document.getElementById('columna3');
var progreso3 = document.getElementById('progreso3');
var etiqueta3 = document.getElementById('etiqueta3');
var porcentaje = document.getElementById('porcentaje');
var valor = 0;
var intervalo = setInterval(function () {
    valor = valor + 1;
    porcentaje.textContent = valor + '%';
    if (valor <= 50) {
        progreso1.style.width = (valor * 2) + '%';
    } else {
        progreso2.style.width = ((valor - 50) * 2) + '%';
        etiqueta2.classList.add('activa');
    }
    if (valor >= 100) {
        clearInterval(intervalo);
        columna3.classList.remove('oculta');
        etiqueta3.classList.add('activa');
        etiqueta3.classList.add('finalizada');
        setTimeout(function () {
            progreso3.style.width = '100%';
        }, 600);
        setTimeout(function () {
            window.location.replace('inicio.html');
        }, 2800);
    }
}, 50);