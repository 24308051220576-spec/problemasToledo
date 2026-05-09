document.getElementById("formulario").addEventListener("submit", function(event) {
    event.preventDefault();
    
    var distancia = parseFloat(document.getElementById("distancia").value);
    var velocidad = parseFloat(document.getElementById("velocidad").value);

    if (distancia > 0 && velocidad > 0) {
        var tiempo = distancia / velocidad;

        const resultado = `
            <div>
                <p>Distancia: ${distancia}</p>
                <p>Velocidad: ${velocidad}</p>
                <p>Tiempo: ${tiempo}</p>
            </div>
        `;
        
        document.getElementById("resultado").innerHTML = resultado;
    } else {
        document.getElementById("resultado").innerHTML = "<p>Ingresa valores válidos mayores a 0</p>";
    }
});
