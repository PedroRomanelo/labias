/* ==========================================================
   LabIA — dados fictícios (mock) para fins de demonstração.
   Nenhum dado aqui pertence a paciente real.
   ========================================================== */

// Exame de sangue "genérico" usado como base para os pacientes.
// referencia: [min, max] — quando nulo, é um limite (ex: "< 5")
function criarPainel(valores) {
  const base = [
    { chave: "hemoglobina", nome: "Hemoglobina", unidade: "g/dL", referencia: [12.0, 17.0] },
    { chave: "hematocrito", nome: "Hematócrito", unidade: "%", referencia: [36, 50] },
    { chave: "leucocitos", nome: "Leucócitos", unidade: "/mm³", referencia: [4000, 11000] },
    { chave: "plaquetas", nome: "Plaquetas", unidade: "/mm³", referencia: [150000, 450000] },
    { chave: "glicose", nome: "Glicose em jejum", unidade: "mg/dL", referencia: [70, 99] },
    { chave: "colesterol", nome: "Colesterol total", unidade: "mg/dL", referencia: [0, 190] },
    { chave: "triglicerideos", nome: "Triglicerídeos", unidade: "mg/dL", referencia: [0, 150] },
    { chave: "creatinina", nome: "Creatinina", unidade: "mg/dL", referencia: [0.6, 1.3] },
    { chave: "ureia", nome: "Ureia", unidade: "mg/dL", referencia: [15, 45] },
    { chave: "potassio", nome: "Potássio", unidade: "mEq/L", referencia: [3.5, 5.1] },
    { chave: "pcr", nome: "PCR (Proteína C Reativa)", unidade: "mg/L", referencia: [0, 5] },
    { chave: "troponina", nome: "Troponina", unidade: "ng/mL", referencia: [0, 0.04] },
  ];

  return base.map((item) => {
    const valor = valores[item.chave];
    const [min, max] = item.referencia;
    const alterado = valor < min || valor > max;
    return { ...item, valor, alterado };
  });
}

const PACIENTES = [
  {
    id: "p1",
    nome: "Maria Aparecida Souza",
    idade: 68,
    prioridade: 1,
    dataExame: "28/06/2026",
    horaColeta: "07:12",
    exame: criarPainel({
      hemoglobina: 11.2,
      hematocrito: 34,
      leucocitos: 9800,
      plaquetas: 210000,
      glicose: 102,
      colesterol: 205,
      triglicerideos: 160,
      creatinina: 1.1,
      ureia: 38,
      potassio: 6.2,
      pcr: 12.4,
      troponina: 0.89,
    }),
    comentarioIA:
      "Troponina significativamente elevada associada a alteração de potássio (hipercalemia) — padrão compatível com possível evento cardíaco agudo. PCR elevado sugere processo inflamatório concomitante.",
  },
  {
    id: "p2",
    nome: "José Carlos Lima",
    idade: 54,
    prioridade: 1,
    dataExame: "28/06/2026",
    horaColeta: "07:40",
    exame: criarPainel({
      hemoglobina: 12.8,
      hematocrito: 39,
      leucocitos: 18700,
      plaquetas: 98000,
      glicose: 110,
      colesterol: 178,
      triglicerideos: 140,
      creatinina: 1.6,
      ureia: 52,
      potassio: 5.4,
      pcr: 187,
      troponina: 0.02,
    }),
    comentarioIA:
      "Leucocitose acentuada, PCR muito elevado e plaquetopenia sugerem processo infeccioso sistêmico com possível evolução para sepse. Função renal alterada reforça a gravidade do quadro.",
  },
  {
    id: "p3",
    nome: "Ana Beatriz Ferreira",
    idade: 45,
    prioridade: 2,
    dataExame: "29/06/2026",
    horaColeta: "08:05",
    exame: criarPainel({
      hemoglobina: 13.1,
      hematocrito: 40,
      leucocitos: 7200,
      plaquetas: 260000,
      glicose: 218,
      colesterol: 195,
      triglicerideos: 210,
      creatinina: 0.9,
      ureia: 30,
      potassio: 4.2,
      pcr: 6.1,
      troponina: 0.01,
    }),
    comentarioIA:
      "Glicemia consideravelmente elevada associada a alterações no perfil lipídico sugerem quadro de diabetes descompensada. Recomenda-se reavaliação do tratamento glicêmico.",
  },
  {
    id: "p4",
    nome: "Roberto Nascimento",
    idade: 61,
    prioridade: 2,
    dataExame: "29/06/2026",
    horaColeta: "08:30",
    exame: criarPainel({
      hemoglobina: 14.5,
      hematocrito: 44,
      leucocitos: 6800,
      plaquetas: 230000,
      glicose: 96,
      colesterol: 268,
      triglicerideos: 310,
      creatinina: 1.0,
      ureia: 33,
      potassio: 4.5,
      pcr: 4.2,
      troponina: 0.02,
    }),
    comentarioIA:
      "Colesterol total e triglicerídeos significativamente acima da referência, indicando risco cardiovascular aumentado. Sugere-se investigação complementar do perfil lipídico.",
  },
  {
    id: "p5",
    nome: "Fernanda Costa",
    idade: 29,
    prioridade: 3,
    dataExame: "30/06/2026",
    horaColeta: "09:00",
    exame: criarPainel({
      hemoglobina: 13.6,
      hematocrito: 41,
      leucocitos: 6200,
      plaquetas: 280000,
      glicose: 88,
      colesterol: 165,
      triglicerideos: 95,
      creatinina: 0.8,
      ureia: 28,
      potassio: 4.3,
      pcr: 1.2,
      troponina: 0.01,
    }),
    comentarioIA:
      "Exame dentro dos parâmetros de normalidade. Sem alterações relevantes identificadas no painel avaliado.",
  },
  {
    id: "p6",
    nome: "Lucas Martins",
    idade: 33,
    prioridade: 3,
    dataExame: "30/06/2026",
    horaColeta: "09:20",
    exame: criarPainel({
      hemoglobina: 15.0,
      hematocrito: 45,
      leucocitos: 5900,
      plaquetas: 310000,
      glicose: 91,
      colesterol: 172,
      triglicerideos: 110,
      creatinina: 1.0,
      ureia: 32,
      potassio: 4.1,
      pcr: 0.8,
      troponina: 0.01,
    }),
    comentarioIA: "Resultados compatíveis com normalidade em todos os parâmetros avaliados.",
  },
  {
    id: "p7",
    nome: "Beatriz Oliveira",
    idade: 40,
    prioridade: 3,
    dataExame: "30/06/2026",
    horaColeta: "09:45",
    exame: criarPainel({
      hemoglobina: 13.2,
      hematocrito: 39,
      leucocitos: 6500,
      plaquetas: 265000,
      glicose: 93,
      colesterol: 192,
      triglicerideos: 130,
      creatinina: 0.9,
      ureia: 29,
      potassio: 4.0,
      pcr: 1.5,
      troponina: 0.01,
    }),
    comentarioIA:
      "Discreta elevação do colesterol total, sem outras alterações relevantes. Sugere-se atenção a hábitos alimentares; sem indícios de gravidade.",
  },
];

// Exame "do paciente" exibido na área logada como paciente (mock fixo, sempre o mesmo)
const EXAME_PACIENTE = {
  nome: "Carlos Eduardo Ramos",
  idade: 37,
  dataExame: "30/06/2026",
  laboratorio: "LabIA Diagnósticos",
  exame: criarPainel({
    hemoglobina: 14.1,
    hematocrito: 42,
    leucocitos: 7600,
    plaquetas: 245000,
    glicose: 104,
    colesterol: 201,
    triglicerideos: 168,
    creatinina: 1.0,
    ureia: 34,
    potassio: 4.4,
    pcr: 2.1,
    troponina: 0.01,
  }),
};

// Agenda mockada exibida para o médico
const AGENDA = [
  { hora: "07:00", paciente: "Maria Aparecida Souza", tipo: "Retorno — cardiologia" },
  { hora: "07:30", paciente: "José Carlos Lima", tipo: "Avaliação urgente" },
  { hora: "08:30", paciente: "Ana Beatriz Ferreira", tipo: "Consulta — endocrinologia" },
  { hora: "09:15", paciente: "Roberto Nascimento", tipo: "Consulta — cardiologia preventiva" },
  { hora: "10:00", paciente: "Fernanda Costa", tipo: "Consulta de rotina" },
  { hora: "10:45", paciente: "Lucas Martins", tipo: "Check-up anual" },
  { hora: "13:30", paciente: "Beatriz Oliveira", tipo: "Retorno de exames" },
  { hora: "14:15", paciente: "Novo paciente", tipo: "Primeira consulta" },
];
