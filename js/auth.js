/* ==========================================================
   LabIA — modal de login (demonstração, sem autenticação real)
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const overlay = document.getElementById("overlayLogin");
  const btnAbrirLogin = document.getElementById("btnAbrirLogin");
  const btnAbrirLoginHero = document.getElementById("btnAbrirLoginHero");
  const btnFecharLogin = document.getElementById("btnFecharLogin");

  const viewPaciente = document.getElementById("viewPaciente");
  const viewMedico = document.getElementById("viewMedico");
  const btnSouMedico = document.getElementById("btnSouMedico");
  const btnSouPaciente = document.getElementById("btnSouPaciente");

  const formPaciente = document.getElementById("formPaciente");
  const formMedico = document.getElementById("formMedico");

  function abrirModal() {
    overlay.classList.add("aberto");
  }

  function fecharModal() {
    overlay.classList.remove("aberto");
  }

  function mostrarPaciente() {
    viewPaciente.style.display = "block";
    viewMedico.style.display = "none";
  }

  function mostrarMedico() {
    viewPaciente.style.display = "none";
    viewMedico.style.display = "block";
  }

  btnAbrirLogin.addEventListener("click", abrirModal);
  btnAbrirLoginHero.addEventListener("click", abrirModal);
  btnFecharLogin.addEventListener("click", fecharModal);

  overlay.addEventListener("click", (evento) => {
    if (evento.target === overlay) fecharModal();
  });

  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape") fecharModal();
  });

  btnSouMedico.addEventListener("click", mostrarMedico);
  btnSouPaciente.addEventListener("click", mostrarPaciente);

  // Nenhuma credencial é verificada — apenas redireciona conforme o perfil escolhido.
  formPaciente.addEventListener("submit", (evento) => {
    evento.preventDefault();
    window.location.href = "paciente.html";
  });

  formMedico.addEventListener("submit", (evento) => {
    evento.preventDefault();
    window.location.href = "medico.html";
  });
});
