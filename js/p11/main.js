document.getElementById("formulario").addEventListener("submit", function(event) {
    event.preventDefault();
    
    var precio = parseFloat(document.getElementById("precio").value);
    var duracion = parseFloat(document.getElementById("duracion").value);

    if (precio > 0 && duracion > 0) {
        var costoTotal = precio * duracion;

        const resultado = `
            <div>
                <p>Precio por noche: ${precio}</p>
                <p>Duración de la estancia: ${duracion}</p>
                <p>Costo total de la estancia: ${costoTotal}</p>
            </div>
        `;
        
        document.getElementById("resultado").innerHTML = resultado;
    } else {
        document.getElementById("resultado").innerHTML = "<p>Ingresa valores válidos mayores a 0</p>";
    }
});
