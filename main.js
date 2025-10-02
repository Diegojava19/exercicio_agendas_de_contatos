const form = document.getElementById("form-contato");
const listaContatos = document.getElementById("lista-contatos");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const nome = document.getElementById("nome").value;
    const telefone = document.getElementById("telefone").value;

    // Cria uma nova linha
    const linha = document.createElement("tr");
    linha.innerHTML = `
        <td>${nome}</td>
        <td>${telefone}</td>
    `;

    listaContatos.appendChild(linha);

    // Limpa os campos
    form.reset();
});
