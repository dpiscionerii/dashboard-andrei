// ===== EDITE SOMENTE ESTE ARQUIVO PARA PERSONALIZAR O SITE =====
// Salve, envie ao GitHub e pronto. Campos vazios ("") simplesmente não aparecem.

window.CONFIG = {
  nome: "Andrei Piscioneri",
  titulo: "Estudante de Análise e Desenvolvimento de Sistemas",
  resumo: "Crio sites e sistemas para empresas e comércios, com conhecimento de hardware e software.",
  email: "piscioneriandrei@gmail.com",

  servicos: [
    { titulo: "Sites", texto: "Páginas rápidas e bem acabadas para empresas e comércios." },
    { titulo: "Sistemas", texto: "Sistemas sob medida para organizar e agilizar o negócio." },
    { titulo: "Hardware", texto: "Montagem e reparo de computadores, para entender o equipamento por trás do sistema." },
  ],

  // Painel que abre ao clicar em cada rede.
  // avatar: caminho de uma foto sua (ex.: "fotos/perfil.jpg"). bio/seguidores/etc.: preencha se quiser mostrar.
  redes: [
    { id: "instagram", titulo: "Instagram", usuario: "d.piscionerii", url: "https://www.instagram.com/d.piscionerii",
      nome: "Andrei Piscioneri", avatar: "", bio: "", posts: "", seguidores: "", seguindo: "" },
    { id: "tiktok", titulo: "TikTok", usuario: "dreizadass", url: "https://www.tiktok.com/@dreizadass",
      nome: "Andrei Piscioneri", avatar: "", bio: "", posts: "", seguidores: "", seguindo: "" },
    // GitHub busca foto, bio, seguidores e repositórios sozinho (precisa de internet).
    { id: "github", titulo: "GitHub", usuario: "dpiscionerii", url: "https://github.com/dpiscionerii",
      nome: "Andrei Piscioneri", avatar: "", bio: "" },
  ],

  curriculo: {
    pdf: "curriculo.pdf",
    cargo: "Estudante de Análise e Desenvolvimento de Sistemas",
    resumo: "Profissional organizado, proativo e responsável, com experiência nas áreas de Recursos Humanos, operações e rotinas administrativas. Comprometido em contribuir para o crescimento da empresa, buscando constantemente aprender e desenvolver minhas habilidades.",
    contato: [
      { icone: "pin", texto: "Joinville, SC, Brasil" },
      { icone: "mail", texto: "piscioneriandrei@gmail.com" },
      { icone: "tel", texto: "(47) 98483-3459" },
      { icone: "user", texto: "Brasileiro, 19 anos" },
    ],
    experiencia: [
      { empresa: "Fredy Pneus LTDA", cargo: "Auxiliar de Recursos Humanos", periodo: "Mai/2026 – Atual", itens: [
        "Apoio nos processos de recrutamento e seleção",
        "Divulgação de vagas e busca ativa de candidatos",
        "Triagem e contato com candidatos",
        "Aplicação de testes e dinâmicas com candidatos",
        "Organização e controle de estoque de EPIs",
        "Controle e entrega de EPIs para funcionários e filiais",
        "Apoio na realização de inventários",
        "Organização de documentos e rotinas administrativas" ] },
      { empresa: "Du'cava Salgadinhos", periodo: "Dez/2025 – Mai/2026", itens: [
        "Organização e controle de estoque",
        "Recebimento e conferência de mercadorias",
        "Separação e preparação de pedidos",
        "Conferência de notas fiscais",
        "Atendimento e atualização de planilhas",
        "Etiquetagem e organização de produtos",
        "Apoio no setor operacional e logístico" ] },
    ],
    estagio: [
      { empresa: "Du'cava Salgadinhos", periodo: "Jul/2025 – Dez/2025 (efetivação)", itens: [
        "Organização e preparação de materiais",
        "Colagem de etiquetas e montagem de caixas",
        "Apoio às atividades operacionais",
        "Organização do ambiente e dos materiais" ] },
    ],
    formacao: [
      { titulo: "Análise e Desenvolvimento de Sistemas", detalhe: "Unisociesc, em andamento" },
      { titulo: "Técnico em Planejamento e Controle da Produção", detalhe: "SENAI" },
      { titulo: "Ensino Médio", detalhe: "Concluído" },
    ],
    cursos: [
      { titulo: "Montador e Reparador de Computadores", detalhe: "160h, Prefeitura de Joinville" },
      { titulo: "Cuidores e Produtividade", detalhe: "10h, SENAI" },
      { titulo: "Manufatura Enxuta (Lean Manufacturing)", detalhe: "40h, SENAI" },
      { titulo: "Gestão do Tempo e Produtividade", detalhe: "20h, SENAI" },
      { titulo: "Gestão de Equipes", detalhe: "30h, SENAI" },
      { titulo: "Cultura Lean", detalhe: "30h, SENAI" },
    ],
    conhecimentos: [
      { grupo: "Recursos Humanos", itens: ["Recrutamento e seleção", "Divulgação de vagas", "Triagem e busca de candidatos", "Aplicação de testes", "Organização de documentos"] },
      { grupo: "Administrativo e operacional", itens: ["Controle de estoque", "Inventário", "Gestão de EPIs", "Conferência de mercadorias", "Notas fiscais", "Planilhas"] },
      { grupo: "Tecnologia", itens: ["Microsoft Excel", "Microsoft Word", "Windows", "Redes sociais", "ChatGPT"] },
      { grupo: "Software e ferramentas", itens: ["Supabase (básico)", "Vercel (básico)", "GitHub (básico)", "PostgreSQL (básico)", "AppScript (básico)"] },
    ],
    idiomas: [
      { nome: "Português", nivel: "Nativo" },
      { nome: "Inglês", nivel: "Básico" },
      { nome: "Italiano", nivel: "Básico" },
    ],
  },
};
