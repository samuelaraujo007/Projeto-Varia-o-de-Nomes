document.addEventListener("DOMContentLoaded", function() {
    let texto = document.querySelector("#text");
    document.querySelector("#btn").addEventListener ("click", function() {
        const nome = texto.value.trim();
        document.querySelector("#caracteres-numero").textContent = nome.length;
        document.querySelector("#minuscula").textContent = nome.toLowerCase();
        document.querySelector("#maiscula").textContent = nome.toUpperCase();
        texto.value="";
    });
});