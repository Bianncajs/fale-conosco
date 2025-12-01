const form = document.getElementById("contato");

form.addEventListener("submit", function(event) {
    event.preventDefault(); // evita envio real
    alert("Formulário enviado com sucesso!");
});