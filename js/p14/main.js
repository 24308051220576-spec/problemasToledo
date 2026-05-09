document.getElementById("formulario").addEventListener("submit", function(event) {
    event.preventDefault();
    
    var year = parseFloat(document.getElementById("year").value);
    var currentYear = parseFloat(document.getElementById("currentYear").value);

    if (year > 0 && currentYear > 0) {
        var age = currentYear - year;

        const resultado = `
            <div>
                <p>Año de nacimiento: ${year}</p>
                <p>Edad: ${age}</p>
            </div>
        `;
        
        document.getElementById("resultado").innerHTML = resultado;
    } else {
        document.getElementById("resultado").innerHTML = "<p>Ingresa valores válidos mayores a 0</p>";
    }
});
