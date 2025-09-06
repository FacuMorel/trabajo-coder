
// Funcion que Solicita los datos al usuario

function pedirDatos() {
    
    let nombre = prompt("Ingrese su nombre:");
    let apellido = prompt("Ingrese su apellido:");
    let edad = parseInt(prompt("Ingrese su edad:"));
    let dia = parseInt(prompt("Ingrese el día de su nacimiento (1-31):"));
    let mes = parseInt(prompt("Ingrese el mes de su nacimiento (1-12):"));

    if (!nombre || !apellido || isNaN(edad) || isNaN(dia) || isNaN(mes)) {
        alert("Datos inválidos. Intente nuevamente.");
        return pedirDatos();
    }

    return { nombre, apellido, edad, dia, mes };
}

// Determina el signo zodiacal según día y mes
function obtenerSigno(dia, mes) {
    let signo = "";

    if ((dia >= 21 && mes === 3) || (dia <= 20 && mes === 4)) signo = "Aries";
    else if ((dia >= 21 && mes === 4) || (dia <= 20 && mes === 5)) signo = "Tauro";
    else if ((dia >= 21 && mes === 5) || (dia <= 21 && mes === 6)) signo = "Géminis";
    else if ((dia >= 22 && mes === 6) || (dia <= 22 && mes === 7)) signo = "Cáncer";
    else if ((dia >= 23 && mes === 7) || (dia <= 23 && mes === 8)) signo = "Leo";
    else if ((dia >= 24 && mes === 8) || (dia <= 22 && mes === 9)) signo = "Virgo";
    else if ((dia >= 23 && mes === 9) || (dia <= 22 && mes === 10)) signo = "Libra";
    else if ((dia >= 23 && mes === 10) || (dia <= 22 && mes === 11)) signo = "Escorpio";
    else if ((dia >= 23 && mes === 11) || (dia <= 21 && mes === 12)) signo = "Sagitario";
    else if ((dia >= 22 && mes === 12) || (dia <= 20 && mes === 1)) signo = "Capricornio";
    else if ((dia >= 21 && mes === 1) || (dia <= 19 && mes === 2)) signo = "Acuario";
    else if ((dia >= 20 && mes === 2) || (dia <= 20 && mes === 3)) signo = "Piscis";
    else signo = "Fecha inválida";

    return signo;
}

// Mostrar por alert y console
function mostrarResumen(datos, signo) {
    console.log("------ DATOS DEL USUARIO ------");
    console.log("Nombre: " + datos.nombre + " " + datos.apellido);
    console.log("Edad: " + datos.edad);
    console.log("Fecha de nacimiento: " + datos.dia + "/" + datos.mes);
    console.log("Signo: " + signo);
    console.log("--------------------------------");

    alert(
        "Resumen:\n" +
        "Nombre completo: " + datos.nombre + " " + datos.apellido + "\n" +
        "Edad: " + datos.edad + "\n" +
        "Fecha de nacimiento: " + datos.dia + "/" + datos.mes + "\n" +
        "Tu signo zodiacal es: " + signo
    );
}


// EJECUCIÓN DEL SIMULADOR

let datosUsuario = pedirDatos();
let signoUsuario = obtenerSigno(datosUsuario.dia, datosUsuario.mes);
mostrarResumen(datosUsuario, signoUsuario);
