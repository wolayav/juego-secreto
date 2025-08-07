let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);

    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento('p',`Acertaste el número en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
    if (numeroDeUsuario  > numeroSecreto) {
        asignarTextoElemento('p','El número secreto es menor');
    } else {
        asignarTextoElemento('p','El número secreto es mayor');
    }
    intentos++;
    limpiarCaja();
    }
    return;
}

function limpiarCaja() {
    document.querySelector('#valorUsuario').value = '';
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;

    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    
    if (listaNumerosSorteados.length == numeroMaximo) {
        asignarTextoElemento('p','Ya se sortearon todos los números posibles');
    } else {
        if (listaNumerosSorteados.includes(numeroGenerado)) {
            return generarNumeroSecreto();
        } else {
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

function condicionesIniciales() {
    asignarTextoElemento('h1','Juego del número secreto');
    asignarTextoElemento('p',`Indica un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}

function reiniciarJuego() {
    limpiarCaja();
    condicionesIniciales();
    document.querySelector('#reiniciar').setAttribute('disabled','true');
}

condicionesIniciales();

/*

let listaGenerica = [];

let lenguajesDeProgramacion = ['JavaScript', 'C', 'C++', 'Kotlin', 'Python'];

lenguajesDeProgramacion.push('Java', 'Ruby', 'GoLang');

function muestraElementos() {
    console.log(lenguajesDeProgramacion);
}

function muestraElementosOrdenInverso() {
    console.log(lenguajesDeProgramacion.reverse());
}

function calculaPromedio() {
    let listaDeNumeros = [1,2,3,4,5,6];
    if (listaDeNumeros.length === 0) {
        return 0;
    }
    let suma = 0;
    for (let i = 0; i < listaDeNumeros.length; i++) {
        suma += listaDeNumeros[i];
    }
    console.log(suma / listaDeNumeros.length);
}

function muestraMaxMin() {
    let listaDeNumeros = [1,2,3,4,5,6];
    let numeroMax = 0;
    let numeroMin = 0;
    for (let i = 0; i < listaDeNumeros.length; i++) {
        if (numeroMax < listaDeNumeros[i]) {
            numeroMax = listaDeNumeros[i];
        } else if (numeroMax > listaDeNumeros[i]) {
            numeroMin = listaDeNumeros[i];
        }
        }
    console.log(numeroMax, numeroMin);
}

function sumaElementos() {
    let listaDeNumeros = [1,2,3,4,5,6];
    let suma = 0;
    for (let i = 0; i < listaDeNumeros.length; i++) {
        suma += listaDeNumeros[i];
    }
    console.log(suma);
}

function posicionLista(numero) {
    let listaDeNumeros = [1,2,3,4,5,6];
    let resultado
    for (let i = 0; i < listaDeNumeros.length; i++) {
        if (numero == listaDeNumeros[i]) {
            resultado = i;
        } else {
            resultado = -1;
        }
        }
    console.log(resultado);
}

function sumaListas() {
    let listaDeNumerosUno = [1,2,3,4,5,6];
    let listaDeNumerosDos = [7,8,9,10,11,12];
    let suma = [];
    for (let i = 0; i < listaDeNumerosUno.length; i++) {
        suma[i] = listaDeNumerosUno[i] + listaDeNumerosDos[i];
    }
    console.log(suma);
}

function cuadradoLista() {
    let listaDeNumeros = [1,2,3,4,5,6];
    let cuadrado = [];
    for (let i = 0; i < listaDeNumeros.length; i++) {
        cuadrado[i] = listaDeNumeros[i] * listaDeNumeros[i];
    }
    console.log(cuadrado);
}

*/