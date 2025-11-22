document.addEventListener("DOMContentLoaded", function () {
  const form = document.querySelector(".form");
  const emailInput = document.getElementById("username");
  const passwordInput = document.getElementById("password");
  const botaoEntrar = document.getElementById("botao-entrar");

  
  let alertTimeout;
  function showAlert(message, type = "error", duration = 3000) {
    let el = document.getElementById("custom-alert");
    if (!el) {
      el = document.createElement("div");
      el.className = `custom-alert ${type}`;
      el.textContent = message;
      document.body.appendChild(el);
      setTimeout(() => el.remove(), duration);
      return;
    }
    el.textContent = message;
    el.classList.remove("error", "success");
    el.classList.add(type);
    el.removeAttribute("hidden");
    clearTimeout(alertTimeout);
    alertTimeout = setTimeout(() => el.setAttribute("hidden", ""), duration);
  }

  function validarEmail(email) {
    if (email.trim() === "") {
      return "O e-mail é obrigatório.";
    }
    if (!email.includes("@") || !email.includes(".")) {
      return "Por favor, insira um e-mail válido.";
    }
    return null;
  }

  function validarSenha(password) {
    if (password === "") {
      return "A senha é obrigatória.";
    }
    if (password.length < 6) {
      return "A senha deve ter no mínimo 6 caracteres.";
    }
    if (!/[a-z]/.test(password)) {
      return "A senha deve conter pelo menos uma letra minúscula.";
    }
    if (!/[A-Z]/.test(password)) {
      return "A senha deve conter pelo menos uma letra maiúscula.";
    }
    if (!/\d/.test(password)) {
      return "A senha deve conter pelo menos um número.";
    }
    return null;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = emailInput.value;
    const password = passwordInput.value;

    const erroEmail = validarEmail(email);
    const erroSenha = validarSenha(password);

    if (erroEmail) {
      showAlert(erroEmail, "error", 3500);
      emailInput.focus();
      return;
    }

    if (erroSenha) {
      showAlert(erroSenha, "error", 3500);
      passwordInput.focus();
      return;
    }

    if (botaoEntrar) {
      botaoEntrar.innerText = "Login efetuado com Sucesso!";
      botaoEntrar.style.backgroundColor = "transparent";
      botaoEntrar.style.color = "#39ff8e";
    }
    showAlert("Login realizado com sucesso!", "success", 3000);

    setTimeout(() => {
      if (botaoEntrar) {
        botaoEntrar.innerText = "Entrar";
        botaoEntrar.style.backgroundColor = "";
        botaoEntrar.style.color = "";
      }
    }, 3000);
  });
});