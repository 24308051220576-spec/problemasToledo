const descuentFijo = 0.20;
const ivaFijo = 0.15;

document.getElementById("formulario").addEventListener("submit", function(event) {
    event.preventDefault(); // ← evita que la página se recargue
    
    var precio = parseFloat(document.getElementById("precio").value);
    
    if (precio > 0) {
        var total = precio - (precio * descuentFijo);
        var totalIva = total * ivaFijo;
        total += totalIva;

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