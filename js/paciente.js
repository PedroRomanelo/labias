/* ==========================================================
   LabIA — área do paciente (dados fictícios de js/data.js)
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const dados = EXAME_PACIENTE;

  document.getElementById("tituloPaciente").textContent = `Olá, ${dados.nome.split(" ")[0]}`;
  document.getElementById("exameNomeLaboratorio").textContent = `${dados.laboratorio} — Hemograma completo + perfil metabólico`;
  document.getElementById("exameData").textContent = `Coletado em ${dados.dataExame}`;

  const corpo = document.getElementById("corpoTabelaExame");

  dados.exame.forEach((item) => {
    const [min, max] = item.referencia;
    const faixa = min === 0 ? `até ${max} ${item.unidade}` : `${min} – ${max} ${item.unidade}`;

    const linha = document.createElement("tr");
    if (item.alterado) linha.classList.add("linha-alterada");

    linha.innerHTML = `
      <td>${item.nome}</td>
      <td class="valor-resultado">${item.valor} ${item.unidade}</td>
      <td>${faixa}</td>
      <td>
        <span class="selo ${item.alterado ? "selo-alterado" : "selo-normal"}">
          ${item.alterado ? "Fora da faixa" : "Normal"}
        </span>
      </td>
    `;

    corpo.appendChild(linha);
  });

  // Download meramente demonstrativo — nenhum arquivo é gerado de verdade.
  document.getElementById("btnDownloadExame").addEventListener("click", () => {
    mostrarToast("Simulação: em um sistema real, o PDF do exame seria baixado agora.");
  });

  function mostrarToast(mensagem) {
    const toast = document.getElementById("toast");
    toast.textContent = mensagem;
    toast.classList.add("mostrar");
    clearTimeout(window._toastTimeout);
    window._toastTimeout = setTimeout(() => toast.classList.remove("mostrar"), 3200);
  }
});
