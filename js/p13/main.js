document.getElementById("formulario").addEventListener("submit", function(event) {
    event.preventDefault();
    
    var precio = parseFloat(document.getElementById("precio").value);
    var cantidad = parseFloat(document.getElementById("cantidad").value);

    if (precio > 0 && cantidad > 0) {
        var costoTotal = precio * cantidad;

        const resultado = `
            <div>
                <p>Precio del dollar: ${precio}</p>
                <p>Cantidad de dolares a comprar: ${cantidad}</p>
                <p>Costo total: ${costoTotal}</p>
            </div>
        `;
        
        document.getElementById("resultado").innerHTML = resultado;
    } else {
        document.getElementById("resultado").innerHTML = "<p>Ingresa valores válidos mayores a 0</p>";
    }
});
