const imgGrande = document.getElementById("imgGrande");
const miniaturas = document.querySelectorAll(".miniatura");

// evento a cada miniatura
miniaturas.forEach(miniatura => {
    miniatura.addEventListener("click", function() {
        // Cambiar la imagen grande al src de la miniatura
        imgGrande.src = this.src;
        imgGrande.alt = this.alt;

        // Quitar la clase activa 
        miniaturas.forEach(m => m.classList.remove("activa"));

        // Agregar la clase activa a la miniatura 
        this.classList.add("activa");
    });
});
