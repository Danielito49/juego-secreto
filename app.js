let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento('p',`Acertaste el número en ${intentos} ${(    intentos === 1)?'vez':'veces'}`);
    document.getElementById('reiniciar').disabled = false;
    } else{
        if (numeroDeUsuario > numeroSecreto){
            asignarTextoElemento('p','El número secreto es menor');
        } else {
            asignarTextoElemento('p','El número secreto es mayor');
        }
        intentos++;
        limpiarCaja();
    }
    return;
}

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function generarNumeroSecreto(){
    let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;
    if (listaNumerosSorteados.length >= numeroMaximo){
        asignarTextoElemento('p','Se han sorteado todos los números disponibles');
        document.getElementById('valorUsuario').disabled = true;
        document.querySelector('#container__boton').disabled = true;
    } else {
        if(listaNumerosSorteados.includes(numeroGenerado)){
            return generarNumeroSecreto();
        } else {
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

function limpiarCaja(){
    document.querySelector('#valorUsuario').value = '';
    return;
}

function reiniciarJuego(){
    limpiarCaja();
    condicionesIniciales();
}

function condicionesIniciales(){
    asignarTextoElemento('h1', 'Juego del número secreto!');
    asignarTextoElemento('p','Indica un número del 1 al '+numeroMaximo);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
    document.getElementById('reiniciar').disabled = true;
    if (listaNumerosSorteados.length < numeroMaximo) {
        document.getElementById('valorUsuario').disabled = false;
        document.querySelector('.container__boton').disabled = false;
    } else {
        document.getElementById('valorUsuario').disabled = true;
        document.querySelector('.container__boton').disabled = true;
    }
}

condicionesIniciales();

