document.getElementById("formulario").addEventListener("submit", function(event) {
    event.preventDefault();
    
    var metros = parseFloat(document.getElementById("metros").value);
    var precio = 100; // Precio fijo por metro cuadrado

    if (metros > 0) {
        var costo = metros * precio;

        const resultado = `
            <div>
                <p>Metros cuadrados: ${metros}</p>
                <p>Costo: ${costo}</p>
            </div>
        `;
        
        document.getElementById("resultado").innerHTML = resultado;
    } else {
        document.getElementById("resultado").innerHTML = "<p>Ingresa valores válidos mayores a 0</p>";
    }
});
