// ⬇️ Cole aqui a URL que o Apps Script gerou para você
const URL_PLANILHA = "AKfycbxpowWLZolIQnlTjm69NiFIyqF5c4dniRu2t_Es9lY9pc78Dh8kmc4PWWjDYgGdsOB6";

// Pega o formulário pelo id que colocamos no HTML
const formulario = document.getElementById("formulario");
const mensagem   = document.getElementById("mensagem");

// "Escuta" quando o formulário for enviado
formulario.addEventListener("submit", function(evento) {

  // Impede a página de recarregar
  evento.preventDefault();

  // Coleta os valores digitados pelo usuário
  const dados = {
    nome:  document.getElementById("nome").value,
    email: document.getElementById("email").value,
    turma: document.getElementById("turma").value
  };

  // Envia os dados para a planilha
  fetch(URL_PLANILHA, {
    method: "POST",
    body: JSON.stringify(dados)
  })
  .then(function() {
    // Exibe a mensagem de sucesso
    mensagem.style.display = "block";
    formulario.style.display = "none";
  })
  .catch(function() {
    alert("Algo deu errado. Tente novamente!");
  });
