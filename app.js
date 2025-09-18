let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10

function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById("valorUsuario").value);
    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento("p", `Acertaste el número en ${intentos} ${(intentos ===1) ? "intento" : "intentos"}`);
        document.getElementById("reiniciar").removeAttribute("disabled");
    } else {
        if (numeroDeUsuario > numeroSecreto) {
            asignarTextoElemento("p", "No acertaste, el número secreto es menor");
    } else {
        asignarTextoElemento("p", "No acertaste, el número secreto es mayor");
    }
    intentos++;
    limpiarCaja();
    }
    return;
}

function limpiarCaja() {
    let valorCaja = document.querySelector("#valorUsuario").value = "";
}

function generarNumSecreto() {
    let numeroGenerado = Math.floor(Math.random()*numeroMaximo)+1;
    console.log(listaNumerosSorteados);
    console.log(numeroGenerado);

    if (listaNumerosSorteados.length == numeroMaximo) {
        asignarTextoElemento("p", "Ya se sortearon todos los números posibles")
        listaNumerosSorteados = [];
    } else {
        if (listaNumerosSorteados.includes(numeroGenerado)) {
        return generarNumSecreto();
        } else {
        listaNumerosSorteados.push(numeroGenerado);
        return numeroGenerado
        }
    } 
}

function condicionesIniciales() {
    asignarTextoElemento("h1", "Juego del número secreto");
    asignarTextoElemento("p",`Ingresa un número del 1 al ${numeroMaximo}`);
    intentos = 1;
    numeroSecreto = generarNumSecreto();
}

function reiniciarJuego() {
    //Limpiar caja.
    limpiarCaja();
    //indicar mensaje de intervalo de numeros.
    condicionesIniciales();
    //Deshabilitar el boton de nuevo juego.
    document.querySelector("#reiniciar").setAttribute("disabled", "true")
    //Inicializar numero de intentos.
    intentos = 1;
}

condicionesIniciales();