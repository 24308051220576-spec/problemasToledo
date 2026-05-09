document.getElementById("formulario").addEventListener("submit", function(event) {
    event.preventDefault();
    
    var tiempo = parseFloat(document.getElementById("tiempo").value);
    var precio = parseFloat(document.getElementById("precio").value);

    if (tiempo > 0 && precio > 0) {
        var costo = tiempo * precio;

        const resultado = `
            <div>
                <p>Tiempo: ${tiempo}</p>
                <p>Precio: ${precio}</p>
                <p>Costo: ${costo}</p>
            </div>
        `;
        
        document.getElementById("resultado").innerHTML = resultado;
    } else {
        document.getElementById("resultado").innerHTML = "<p>Ingresa valores válidos mayores a 0</p>";
    }
});
