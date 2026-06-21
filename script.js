document.addEventListener("DOMContentLoaded", function () {
    const formReservacion = document.querySelector("#formReservacion");

    const nombre = document.querySelector("#nombre");
    const contacto = document.querySelector("#contacto");
    const fecha = document.querySelector("#fecha");
    const personas = document.querySelector("#personas");
    const comentarios = document.querySelector("#comentarios");

    const errorNombre = document.querySelector("#errorNombre");
    const errorContacto = document.querySelector("#errorContacto");
    const errorFecha = document.querySelector("#errorFecha");
    const errorPersonas = document.querySelector("#errorPersonas");
    const errorComentarios = document.querySelector("#errorComentarios");

    const mensajeGeneral = document.querySelector("#mensajeGeneral");
    const confirmacion = document.querySelector("#confirmacion");

    fecha.setAttribute("min", obtenerFechaActual());

    function obtenerFechaActual() {
        const hoy = new Date();
        const anio = hoy.getFullYear();
        const mes = String(hoy.getMonth() + 1).padStart(2, "0");
        const dia = String(hoy.getDate()).padStart(2, "0");
        return `${anio}-${mes}-${dia}`;
    }

    function mostrarError(campo, contenedorError, mensaje) {
        campo.classList.add("input-error");
        campo.classList.remove("input-correcto");
        contenedorError.textContent = mensaje;
    }

    function mostrarCorrecto(campo, contenedorError) {
        campo.classList.remove("input-error");
        campo.classList.add("input-correcto");
        contenedorError.textContent = "";
    }

    function limpiarMensajeGeneral() {
        mensajeGeneral.textContent = "";
        mensajeGeneral.className = "mensaje-general";
    }

    function mostrarMensajeGeneral(mensaje, tipo) {
        mensajeGeneral.textContent = mensaje;
        mensajeGeneral.className = `mensaje-general ${tipo}`;
    }

    function validarNombre() {
        const valor = nombre.value.trim();

        if (valor === "") {
            mostrarError(nombre, errorNombre, "El nombre completo es obligatorio.");
            return false;
        }

        if (valor.length < 3) {
            mostrarError(nombre, errorNombre, "El nombre debe tener al menos 3 caracteres.");
            return false;
        }

        mostrarCorrecto(nombre, errorNombre);
        return true;
    }

    function validarContacto() {
        const valor = contacto.value.trim();

        const formatoCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const formatoTelefono = /^[0-9]{8}$/;

        if (valor === "") {
            mostrarError(contacto, errorContacto, "El contacto es obligatorio.");
            return false;
        }

        if (!formatoCorreo.test(valor) && !formatoTelefono.test(valor)) {
            mostrarError(
                contacto,
                errorContacto,
                "Ingrese un correo válido o un teléfono de 8 dígitos."
            );
            return false;
        }

        mostrarCorrecto(contacto, errorContacto);
        return true;
    }

    function validarFecha() {
        const valor = fecha.value;
        const fechaActual = obtenerFechaActual();

        if (valor === "") {
            mostrarError(fecha, errorFecha, "La fecha de reservación es obligatoria.");
            return false;
        }

        if (valor < fechaActual) {
            mostrarError(fecha, errorFecha, "La fecha no puede ser anterior a la fecha actual.");
            return false;
        }

        mostrarCorrecto(fecha, errorFecha);
        return true;
    }

    function validarPersonas() {
        const valor = Number(personas.value);

        if (personas.value.trim() === "") {
            mostrarError(personas, errorPersonas, "El número de personas es obligatorio.");
            return false;
        }

        if (isNaN(valor) || valor <= 0) {
            mostrarError(personas, errorPersonas, "El número de personas debe ser mayor a cero.");
            return false;
        }

        if (!Number.isInteger(valor)) {
            mostrarError(personas, errorPersonas, "El número de personas debe ser un número entero.");
            return false;
        }

        mostrarCorrecto(personas, errorPersonas);
        return true;
    }

    function validarComentarios() {
        const valor = comentarios.value.trim();

        if (valor === "") {
            mostrarError(comentarios, errorComentarios, "El campo de comentarios es obligatorio.");
            return false;
        }

        if (valor.length < 5) {
            mostrarError(comentarios, errorComentarios, "El comentario debe tener al menos 5 caracteres.");
            return false;
        }

        mostrarCorrecto(comentarios, errorComentarios);
        return true;
    }

    function validarFormulario() {
        const nombreValido = validarNombre();
        const contactoValido = validarContacto();
        const fechaValida = validarFecha();
        const personasValidas = validarPersonas();
        const comentariosValidos = validarComentarios();

        return (
            nombreValido &&
            contactoValido &&
            fechaValida &&
            personasValidas &&
            comentariosValidos
        );
    }

    function mostrarConfirmacion() {
        confirmacion.innerHTML = `
            <h3>Reservación registrada correctamente</h3>
            <p>El sistema simuló el envío de la información con los siguientes datos:</p>
            <ul>
                <li><strong>Nombre:</strong> ${nombre.value.trim()}</li>
                <li><strong>Contacto:</strong> ${contacto.value.trim()}</li>
                <li><strong>Fecha de reservación:</strong> ${fecha.value}</li>
                <li><strong>Número de personas:</strong> ${personas.value}</li>
                <li><strong>Comentarios:</strong> ${comentarios.value.trim()}</li>
            </ul>
        `;

        confirmacion.classList.add("visible");
    }

    formReservacion.addEventListener("submit", function (evento) {
        evento.preventDefault();
        limpiarMensajeGeneral();
        confirmacion.classList.remove("visible");
        confirmacion.innerHTML = "";

        if (validarFormulario()) {
            mostrarMensajeGeneral("Formulario enviado correctamente. La reservación fue simulada con éxito.", "exito");
            mostrarConfirmacion();
            formReservacion.reset();

            nombre.classList.remove("input-correcto");
            contacto.classList.remove("input-correcto");
            fecha.classList.remove("input-correcto");
            personas.classList.remove("input-correcto");
            comentarios.classList.remove("input-correcto");
        } else {
            mostrarMensajeGeneral("Revise los campos marcados antes de enviar la reservación.", "error");
        }
    });

    nombre.addEventListener("input", validarNombre);
    contacto.addEventListener("input", validarContacto);
    fecha.addEventListener("change", validarFecha);
    personas.addEventListener("input", validarPersonas);
    comentarios.addEventListener("input", validarComentarios);
});
