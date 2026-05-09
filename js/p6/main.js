document.getElementById("formulario").addEventListener("submit", function(event) {
    event.preventDefault();
    
    var corriente = parseFloat(document.getElementById("corriente").value);
    var voltaje = parseFloat(document.getElementById("voltaje").value);
    
    if (corriente > 0 && voltaje > 0) {
        var potencia = corriente * voltaje;           // Potencia = Voltaje x Corriente
        var voltajeCalculado = potencia / corriente;  // Voltaje = Potencia / Corriente

        const resultado = `
            <div>
                <p>El voltaje es: ${voltajeCalculado.toFixed(2)} V</p>
                <p>La potencia es: ${potencia.toFixed(2)} W</p>
            </div>
        `;
        
        document.getElementById("resultado").innerHTML = resultado;
    } else {
        document.getElementById("resultado").innerHTML = "<p>Ingresa valores válidos mayores a 0</p>";
    }
});