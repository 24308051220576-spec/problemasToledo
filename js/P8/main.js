document.getElementById("formulario").addEventListener("submit", function(event) {
    event.preventDefault();
    
    var parcial1 = parseFloat(document.getElementById("parcial1").value);
    var parcial2 = parseFloat(document.getElementById("parcial2").value);
    var parcial3 = parseFloat(document.getElementById("parcial3").value);

    if (parcial1 > 0 && parcial2 > 0 && parcial3 > 0) {
        var promedio = (parcial1 * 0.25) + (parcial2 * 0.25) + (parcial3 * 0.5);

        const resultado = `
            <div>
                <p>El promedio es: ${promedio.toFixed(2)}</p>
            </div>
        `;
        
        document.getElementById("resultado").innerHTML = resultado;
    } else {
        document.getElementById("resultado").innerHTML = "<p>Ingresa valores válidos mayores a 0</p>";
    }
});