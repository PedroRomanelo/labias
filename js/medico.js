/* ==========================================================
   LabIA — painel médico (dados fictícios de js/data.js)
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const GRUPOS = [
    { nivel: 1, titulo: "Prioridade 1 — Urgente", classe: "nivel-1" },
    { nivel: 2, titulo: "Prioridade 2 — Atenção", classe: "nivel-2" },
    { nivel: 3, titulo: "Prioridade 3 — Rotina", classe: "nivel-3" },
  ];

  const selecionados = new Set();
  const listaPrioridades = document.getElementById("listaPrioridades");

  function renderizarGrupos() {
    listaPrioridades.innerHTML = "";

    GRUPOS.forEach((grupo) => {
      const pacientesDoGrupo = PACIENTES.filter((p) => p.prioridade === grupo.nivel);
      if (pacientesDoGrupo.length === 0) return;

      const secao = document.createElement("section");
      secao.className = `grupo-prioridade ${grupo.classe}`;

      const idsGrupo = pacientesDoGrupo.map((p) => p.id);
      const todosSelecionados = idsGrupo.every((id) => selecionados.has(id));

      secao.innerHTML = `
        <div class="grupo-cabecalho">
          <input type="checkbox" class="checkbox-grupo" data-nivel="${grupo.nivel}" ${todosSelecionados ? "checked" : ""} />
          <span class="titulo-grupo"><span class="bolinha"></span>${grupo.titulo}</span>
          <span class="contador-grupo">${pacientesDoGrupo.length} paciente(s)</span>
          <span class="seta">▾</span>
        </div>
        <div class="lista-pacientes"></div>
      `;

      const listaPacientesEl = secao.querySelector(".lista-pacientes");

      pacientesDoGrupo.forEach((paciente) => {
        const linha = document.createElement("div");
        linha.className = "linha-paciente";
        linha.innerHTML = `
          <input type="checkbox" class="checkbox-paciente" data-id="${paciente.id}" ${selecionados.has(paciente.id) ? "checked" : ""} />
          <div class="info-paciente">
            <span class="nome">${paciente.nome}</span>
            <span class="meta">${paciente.idade} anos · coleta ${paciente.dataExame} às ${paciente.horaColeta}</span>
          </div>
          <button class="btn btn-secundario btn-pequeno btn-ver-exame" data-id="${paciente.id}">Ver exame</button>
        `;
        listaPacientesEl.appendChild(linha);
      });

      // Clicar no cabeçalho recolhe/expande o grupo (exceto no checkbox).
      const cabecalho = secao.querySelector(".grupo-cabecalho");
      cabecalho.addEventListener("click", (evento) => {
        if (evento.target.classList.contains("checkbox-grupo")) return;
        secao.classList.toggle("colapsado");
      });

      // Checkbox do grupo seleciona/desmarca todos os pacientes daquele grupo.
      secao.querySelector(".checkbox-grupo").addEventListener("click", (evento) => {
        evento.stopPropagation();
      });
      secao.querySelector(".checkbox-grupo").addEventListener("change", (evento) => {
        const marcar = evento.target.checked;
        idsGrupo.forEach((id) => (marcar ? selecionados.add(id) : selecionados.delete(id)));
        renderizarGrupos();
      });

      secao.querySelectorAll(".checkbox-paciente").forEach((checkbox) => {
        checkbox.addEventListener("change", (evento) => {
          const id = evento.target.dataset.id;
          if (evento.target.checked) selecionados.add(id);
          else selecionados.delete(id);
          renderizarGrupos();
        });
      });

      secao.querySelectorAll(".btn-ver-exame").forEach((botao) => {
        botao.addEventListener("click", () => abrirModalExame(botao.dataset.id));
      });

      listaPrioridades.appendChild(secao);
    });

    atualizarBarraAcoes();
  }

  function atualizarBarraAcoes() {
    document.getElementById("qtdSelecionados").textContent = selecionados.size;
    document.getElementById("btnDownloadSelecionados").disabled = selecionados.size === 0;
  }

  /* ---------- Modal de exame ---------- */

  const overlayExame = document.getElementById("overlayExame");
  const rotulosPrioridade = { 1: "n1", 2: "n2", 3: "n3" };
  const textosPrioridade = { 1: "Prioridade 1", 2: "Prioridade 2", 3: "Prioridade 3" };

  function abrirModalExame(id) {
    const paciente = PACIENTES.find((p) => p.id === id);
    if (!paciente) return;

    document.getElementById("modalExameNome").textContent = paciente.nome;
    document.getElementById("modalExameMeta").textContent = `${paciente.idade} anos · coleta em ${paciente.dataExame} às ${paciente.horaColeta}`;

    const tagPrioridade = document.getElementById("modalExamePrioridade");
    tagPrioridade.textContent = textosPrioridade[paciente.prioridade];
    tagPrioridade.className = `tag-prioridade ${rotulosPrioridade[paciente.prioridade]}`;

    const corpo = document.getElementById("modalExameCorpo");
    corpo.innerHTML = "";

    paciente.exame.forEach((item) => {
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

    document.getElementById("modalExameComentarioIA").textContent = paciente.comentarioIA;

    overlayExame.classList.add("aberto");
  }

  document.getElementById("btnFecharExame").addEventListener("click", () => {
    overlayExame.classList.remove("aberto");
  });
  overlayExame.addEventListener("click", (evento) => {
    if (evento.target === overlayExame) overlayExame.classList.remove("aberto");
  });

  /* ---------- Modal de agenda ---------- */

  const overlayAgenda = document.getElementById("overlayAgenda");
  const corpoAgenda = document.getElementById("corpoAgenda");

  AGENDA.forEach((item) => {
    const linha = document.createElement("div");
    linha.className = "item-agenda";
    linha.innerHTML = `
      <span class="hora">${item.hora}</span>
      <div class="info-agenda">
        <span class="nome">${item.paciente}</span>
        <span class="tipo">${item.tipo}</span>
      </div>
    `;
    corpoAgenda.appendChild(linha);
  });

  document.getElementById("btnAbrirAgenda").addEventListener("click", () => {
    overlayAgenda.classList.add("aberto");
  });
  document.getElementById("btnFecharAgenda").addEventListener("click", () => {
    overlayAgenda.classList.remove("aberto");
  });
  overlayAgenda.addEventListener("click", (evento) => {
    if (evento.target === overlayAgenda) overlayAgenda.classList.remove("aberto");
  });

  document.addEventListener("keydown", (evento) => {
    if (evento.key !== "Escape") return;
    overlayExame.classList.remove("aberto");
    overlayAgenda.classList.remove("aberto");
  });

  /* ---------- Download demonstrativo ---------- */

  document.getElementById("btnDownloadSelecionados").addEventListener("click", () => {
    if (selecionados.size === 0) return;
    const nomes = PACIENTES.filter((p) => selecionados.has(p.id)).map((p) => p.nome);
    mostrarToast(`Simulação: ${nomes.length} exame(s) seria(m) baixado(s) — ${nomes.join(", ")}.`);
  });

  function mostrarToast(mensagem) {
    const toast = document.getElementById("toast");
    toast.textContent = mensagem;
    toast.classList.add("mostrar");
    clearTimeout(window._toastTimeout);
    window._toastTimeout = setTimeout(() => toast.classList.remove("mostrar"), 3600);
  }

  renderizarGrupos();
});
