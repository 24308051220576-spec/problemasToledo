document.getElementById("formulario").addEventListener("submit", function(event) {
    event.preventDefault();
    
    var distancia = parseFloat(document.getElementById("distancia").value);
    var costo = parseFloat(document.getElementById("costo").value);

    if (distancia > 0 && costo > 0) {
        var precio = distancia * costo;

        const resultado = `
            <div>
                <p>Kilómetros recorridos: ${distancia}</p>
                <p>Costo por kilómetro: ${costo}</p>
                <p>Precio del viaje: ${precio}</p>
            </div>
        `;
        
        document.getElementById("resultado").innerHTML = resultado;
    } else {
        document.getElementById("resultado").innerHTML = "<p>Ingresa valores válidos mayores a 0</p>";
    }
});
