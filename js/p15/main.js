document.getElementById("formulario").addEventListener("submit", function(event) {
    event.preventDefault();
    
    var uso = parseFloat(document.getElementById("uso").value);
    var precio = parseFloat(document.getElementById("precio").value);

    if (uso > 0 && precio > 0) {
        var costo = uso * precio;

        const resultado = `
            <div>
                <p>Hora de uso: ${uso}</p>
                <p>Costo: ${costo}</p>
            </div>
        `;
        
        document.getElementById("resultado").innerHTML = resultado;
    } else {
        document.getElementById("resultado").innerHTML = "<p>Ingresa valores válidos mayores a 0</p>";
    }
});
