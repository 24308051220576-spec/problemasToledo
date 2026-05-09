document.getElementById("formulario").addEventListener("submit", function(event) {
    event.preventDefault();
    
    var cateto1 = parseFloat(document.getElementById("cateto1").value);
    var cateto2 = parseFloat(document.getElementById("cateto2").value);

    if (cateto1 > 0 && cateto2 > 0) {
        var hipotenusa = Math.hypot(cateto1, cateto2);

        const resultado = `
            <div>
                <p>Cateto 1: ${cateto1}</p>
                <p>Cateto 2: ${cateto2}</p>
                <p>Hipotenusa: ${hipotenusa}</p>
            </div>
        `;
        
        document.getElementById("resultado").innerHTML = resultado;
    } else {
        document.getElementById("resultado").innerHTML = "<p>Ingresa valores válidos mayores a 0</p>";
    }
});
