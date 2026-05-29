function validarNombre(valor) {
    const errorSpan = document.getElementById("errorNombre");
    const regexLetras = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;

    if (valor.trim() === "") {
        errorSpan.innerHTML = "El campo no puede estar vacio";
        return false;
    }
    if (valor.length < 3) {
        errorSpan.innerHTML = "Debe tener al menos 3 caracteres";
        return false;
    }

    errorSpan.innerHTML = "";
    return true;
}

function validarDni(valor) {
    const errorSpan = document.getElementById("errorDni");

    if (valor.trim() === "") {
        errorSpan.innerHTML = "Coloque el DNI";
        return false;
    }
    
    if (isNaN(valor)) {
        errorSpan.innerHTML = "El DNI solo contiene numeros";
        return false;
    }
    if (valor.length !== 8) {
        errorSpan.innerHTML = "El DNI lleva 8 digitos";
        return false;
    }

    errorSpan.innerHTML = "";
    return true;
}

function validarFechaNacimiento(valor) {
    const errorSpan = document.getElementById("errorFecha");

    if (valor === "") {
        errorSpan.innerHTML = "Coloque la fecha de nacimiento";
        return false;
    }

    const fechaNacimiento = new Date(valor);
    const fechaActual = new Date();
    
    let edad = fechaActual.getFullYear() - fechaNacimiento.getFullYear();
    const mes = fechaActual.getMonth() - fechaNacimiento.getMonth();
    
    if (mes < 0 || (mes === 0 && fechaActual.getDate() < fechaNacimiento.getDate())) {
        edad--;
    }

    if (edad < 18) {
        errorSpan.innerHTML = "Debes ser mayor de 18 años para inscribirte (Tienes " + edad + " años).";
        return false;
    }

    errorSpan.innerHTML = "";
    return true;
}

document.getElementById("btnEnviar").addEventListener("click", function() {
    const nombreVal = document.getElementById("nombre").value;
    const dniVal = document.getElementById("dni").value;
    const fechaVal = document.getElementById("fechaNac").value;
    const exitoDiv = document.getElementById("mensajeExito");

    const vNombre = validarNombre(nombreVal);
    const vDni = validarDni(dniVal);
    const vFecha = validarFechaNacimiento(fechaVal);

    if (vNombre && vDni && vFecha) {
        exitoDiv.innerHTML = "Inscripcion realizada con exito";
        exitoDiv.className = "exito-msg";
    } else {
        exitoDiv.innerHTML = "";
        exitoDiv.className = "";
    }
});



document.getElementById("btnPreguntas").addEventListener("click", function() {
    const contenedor = document.getElementById("resultadoPreguntas");
    
    let p1 = prompt("¿Cual es tu nacionalidad?");
    let p2 = prompt("¿Cual es tu nivel de conocimiento en programacion? (Basico/Intermedio/Avanzado)");
    let p3 = prompt("¿Por qur elegiste esta carrera?");

    contenedor.innerHTML = `
        <h3>Respuestas del Cuestionario:</h3>
        <p><strong>Pregunta 1:</strong> ${p1}</p>
        <p><strong>Pregunta 2:</strong> ${p2}</p>
        <p><strong>Pregunta 3:</strong> ${p3}</p>
    `;
});