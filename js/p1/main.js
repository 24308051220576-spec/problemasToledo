const precioFijo = 5;

document.getElementById("formulario").addEventListener("submit", function(event) {
    event.preventDefault(); // ← evita que la página se recargue
    
    var consumo = parseFloat(document.getElementById("consumo").value);
    
    if (consumo > 0) {
        var total = consumo * precioFijo;
        
        const resultado = `
            <div>
                <p>El total a pagar es: $${total.toFixed(2)}</p>
            </div>
        `;
        
        document.getElementById("resultado").innerHTML = resultado;
    } else {
        document.getElementById("resultado").innerHTML = "<p>Ingresa un valor válido</p>";
    }
});