document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formulario");
  const btnEnviar = document.getElementById("btnEnviar");
  const sucesso = document.getElementById("mensagem-sucesso");

  btnEnviar.addEventListener("click", (e) => {
    e.preventDefault(); 

    let valido = true;

    document.querySelectorAll(".mensagem-erro").forEach(span => span.textContent = "");
    document.querySelectorAll("input").forEach(inp => inp.classList.remove("erro"));

    const nome = document.getElementById("nome");
    const email = document.getElementById("email");

    if (nome.value.trim() === "") {
      mostrarErro(nome, "O nome não pode estar vazio.");
      valido = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.value.trim() === "") {
      mostrarErro(email, "O email é obrigatório.");
      valido = false;
    } else if (!emailRegex.test(email.value.trim())) {
      mostrarErro(email, "Formato de email inválido.");
      valido = false;
    }

    if (valido) {
      sucesso.style.display = "flex";
      setTimeout(() => {
        sucesso.style.display = "none";
        form.reset();
      }, 3000);
    }
  });

  function mostrarErro(input, mensagem) {
    const span = document.getElementById(`erro-${input.id}`);
    span.textContent = mensagem;
    input.classList.add("erro");
  }
});