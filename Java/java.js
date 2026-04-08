const COSTO_BASE = 100;

let historial = [];

document.getElementById("btnCalcular").addEventListener("click", calcularViaje);

function calcularViaje(){

    let nombre = document.getElementById("inputNombre").value;
    let destino = document.getElementById("selecDestino").value;
    let dias = parseInt(document.getElementById("inputDias").value);
    let fecha = document.getElementById("inputFecha").value;

    // VALIDACIÓN
    if(nombre === "" || destino === "" || isNaN(dias) || fecha === ""){
        document.getElementById("divResultado").innerHTML = "⚠️ Completa todos los campos";
        return;
    }

    let costo = calcularCosto(destino, dias);

    // TEMPORADA ALTA (DICIEMBRE)
    let mes = new Date(fecha).getMonth() + 1;
    if(mes === 12){
        costo *= 1.2;
    }

    let resumen = generarResumen(nombre, destino, dias, fecha, costo);

    // HISTORIAL
    historial.push({
        nombre: nombre,
        destino: destino,
        dias: dias,
        fecha: fecha,
        costo: costo
    });

    let listaHistorial = "<h4>Historial:</h4>";
    historial.forEach(viaje => {
        listaHistorial += `${viaje.nombre} - ${viaje.destino} - Q${viaje.costo}<br>`;
    });

    document.getElementById("divResultado").innerHTML = resumen + listaHistorial;
}

function calcularCosto(destino, dias){
    let costoTotal = COSTO_BASE * dias;

    if(destino === "playa"){
        costoTotal += 50;
    }
    else if(destino === "volcan"){
        costoTotal += 30;
    }
    else{
        costoTotal += 20;
    }

    if(dias > 5){
        costoTotal *= 0.9; // descuento
    }

    return costoTotal;
}

function generarResumen(nombre, destino, dias, fecha, costo){
    let fechaFormateada = new Date(fecha).toLocaleDateString();

    return `
    <h3>Resumen del viaje</h3>
    Nombre: ${nombre} <br>
    Destino: ${destino} <br>
    Días: ${dias} <br>
    Fecha: ${fechaFormateada} <br>
    Costo total: Q${costo.toFixed(2)} <br><br>
    `;
}