const weeksPerMonth = 4;
const monthsPerYear = 12;
const ahorro = 0.15;

document.getElementById("formulario").addEventListener("submit", function(event) {
    event.preventDefault(); // ← evita que la página se recargue
    
    var sueldo = parseFloat(document.getElementById("sueldo").value);
    
    if (sueldo > 0) {
        var ahorroSemanal = sueldo * ahorro; // 15% de ahorro semanal
        var ahorroMensual = ahorroSemanal * weeksPerMonth;
        var ahorroAnual = ahorroMensual * monthsPerYear;

        const resultado = `
            <div>
                <p>El ahorro semanal es: $${ahorroSemanal.toFixed(2)}</p>
                <p>El ahorro mensual es: $${ahorroMensual.toFixed(2)}</p>
                <p>El ahorro anual es: $${ahorroAnual.toFixed(2)}</p>
            </div>
        `;
        
        document.getElementById("resultado").innerHTML = resultado;
    } else {
        document.getElementById("resultado").innerHTML = "<p>Ingresa un valor válido</p>";
    }
});