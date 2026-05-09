document.getElementById("formulario").addEventListener("submit", function(event) {
    event.preventDefault();
    
    var lado = parseFloat(document.getElementById("lado").value);
    
    if (lado > 0) {
        var area = lado * lado;

        const resultado = `
            <div>
                <p>El área es: ${area.toFixed(2)} m²</p>
            </div>
        `;
        
        document.getElementById("resultado").innerHTML = resultado;
    } else {
        document.getElementById("resultado").innerHTML = "<p>Ingresa valores válidos mayores a 0</p>";
    }
});