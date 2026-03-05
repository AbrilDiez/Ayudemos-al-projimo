document.addEventListener("DOMContentLoaded", function () {

    const enlaces = document.querySelectorAll("nav a");

    enlaces.forEach(function (enlace) {
        enlace.addEventListener("click", function (e) {
            e.preventDefault();

            const destino = document.querySelector(this.getAttribute("href"));

            if (destino) {
                destino.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });


    const formulario = document.querySelector("form");

    if (formulario) {
        formulario.addEventListener("submit", function (e) {

            e.preventDefault();

            const nombre = document.getElementById("nombre").value.trim();
            const correo = document.getElementById("correo").value.trim();
            const tipo = document.getElementById("tipo").value;

            if (nombre === "" || correo === "") {
                alert("Por favor complete todos los campos obligatorios.");
                return;
            }

            if (!correo.includes("@")) {
                alert("Ingrese un correo válido.");
                return;
            }

            alert("¡Gracias por apoyar nuestra causa!");

            formulario.reset();
        });
    }


    const contadores = document.querySelectorAll(".contador");

    contadores.forEach(function (contador) {

        const objetivo = +contador.getAttribute("data-objetivo");
        let numero = 0;

        const incrementar = setInterval(function () {

            numero++;

            contador.textContent = numero;

            if (numero >= objetivo) {
                clearInterval(incrementar);
            }

        }, 20);

    });

});