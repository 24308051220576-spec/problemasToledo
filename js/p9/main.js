document.getElementById("formulario").addEventListener("submit", function(event) {
    event.preventDefault();
    
    var horaN = parseFloat(document.getElementById("horaN").value);
    var diaN = parseFloat(document.getElementById("diaN").value);
    var mesN = parseFloat(document.getElementById("mesN").value);
    var añoN = parseFloat(document.getElementById("añoN").value);

    var horaA = parseFloat(document.getElementById("horaA").value);
    var diaA = parseFloat(document.getElementById("diaA").value);
    var mesA = parseFloat(document.getElementById("mesA").value);
    var añoA = parseFloat(document.getElementById("añoA").value);

    if (horaN > 0 && diaN > 0 && mesN > 0 && añoN > 0) {
        var añosVida = añoA - añoN;
        var mesesVida = añosVida * 12 + (mesA - mesN);
        var diasVida = mesesVida * 30 + (diaA - diaN);
        var horasVida = diasVida * 24 + (horaA - horaN);

        const resultado = `
            <div>
                <p>Años de vida: ${añosVida}</p>
                <p>Meses de vida: ${mesesVida}</p>
                <p>Días de vida: ${diasVida}</p>
                <p>Horas de vida: ${horasVida}</p>
            </div>
        `;
        
        document.getElementById("resultado").innerHTML = resultado;
    } else {
        document.getElementById("resultado").innerHTML = "<p>Ingresa valores válidos mayores a 0</p>";
    }
});