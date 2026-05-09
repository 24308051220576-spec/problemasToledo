const optrosGastos = 100; // gastos adicionales por semana

document.getElementById("formulario").addEventListener("submit", function(event) {
    event.preventDefault(); // ← evita que la página se recargue
    
    var precio = parseFloat(document.getElementById("precio").value);
    var dias = parseFloat(document.getElementById("dias").value);
    var sueldo = parseFloat(document.getElementById("sueldo").value);
    
    if (sueldo > 0) {
        var totalHotel = precio * dias;
        var totalComida = sueldo * dias;
        var totalGastos = totalHotel + totalComida + (optrosGastos * dias);
        var totalCheque = totalGastos * 4; // suponiendo que el viaje dura 4 semanas

        const resultado = `
            <div>
                <p>El total del hotel es: $${totalHotel.toFixed(2)}</p>
                <p>El total de la comida es: $${totalComida.toFixed(2)}</p>
                <p>El total de gastos es: $${totalGastos.toFixed(2)}</p>
                <p>El total del cheque es: $${totalCheque.toFixed(2)}</p>
            </div>
        `;
        
        document.getElementById("resultado").innerHTML = resultado;
    } else {
        document.getElementById("resultado").innerHTML = "<p>Ingresa un valor válido</p>";
    }
});