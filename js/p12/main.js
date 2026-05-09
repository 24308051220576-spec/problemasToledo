document.getElementById("formulario").addEventListener("submit", function(event) {
    event.preventDefault();
    
    var base = parseFloat(document.getElementById("base").value);
    var altura = parseFloat(document.getElementById("altura").value);

    if (base > 0 && altura > 0) {
        var area = (base * altura) / 2;

        const resultado = `
            <div>
                <p>Base del triángulo: ${base}</p>
                <p>Altura del triángulo: ${altura}</p>
                <p>Área del triángulo: ${area}</p>
            </div>
        `;
        
        document.getElementById("resultado").innerHTML = resultado;
    } else {
        document.getElementById("resultado").innerHTML = "<p>Ingresa valores válidos mayores a 0</p>";
    }
});
