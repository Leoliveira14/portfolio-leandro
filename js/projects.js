/**
 * ============================================================
 *  PROJETOS — para adicionar um projeto, copie um bloco { ... }
 * ============================================================
 *  Campos:
 *   id          identificador único (sem espaços)
 *   featured    true = cartão grande em destaque
 *   title       { pt, en }
 *   type        { pt, en }  rótulo curto
 *   description { pt, en }
 *   goal        { pt, en }  objetivo (opcional — vazio = escondido)
 *   features    { pt: [...], en: [...] }  (opcional — vazio = escondido)
 *   tech        lista de tecnologias
 *   image       caminho da captura de ecrã, ex.: "assets/img/projeto-01.jpg"
 *               (vazio = é mostrada uma pré-visualização gráfica)
 *   demo        URL do projeto publicado (vazio = botão escondido)
 *   code        URL do código-fonte no GitHub (vazio = botão escondido)
 */
window.PROJECTS = [
  {
    id: "whatsapp-agent",
    featured: true,
    title: {
      pt: "Agente Inteligente de Atendimento via WhatsApp",
      en: "AI-Powered WhatsApp Customer Service Agent"
    },
    type: { pt: "Back-end · Automação · IA", en: "Back-end · Automation · AI" },
    description: {
      pt: "Desenvolvimento de um agente de atendimento automatizado integrado ao WhatsApp, utilizando Node.js e Inteligência Artificial para criar uma solução de comunicação inteligente.",
      en: "Development of an automated customer service agent integrated with WhatsApp, built with Node.js and Artificial Intelligence to deliver an intelligent communication solution."
    },
    goal: {
      pt: "Combinar desenvolvimento back-end, automação e Inteligência Artificial numa aplicação que comunica de forma automática e inteligente através do WhatsApp.",
      en: "Bring together back-end development, automation and Artificial Intelligence in an application that communicates automatically and intelligently through WhatsApp."
    },
    features: {
      pt: ["Integração com o WhatsApp", "Back-end em Node.js", "Respostas com Inteligência Artificial", "Atendimento automatizado"],
      en: ["WhatsApp integration", "Node.js back-end", "AI-powered responses", "Automated customer service"]
    },
    tech: ["Node.js", "AI", "WhatsApp"],
    image: "",
    demo: "",
    code: ""
  },
  {
    id: "rag-knowledge-assistant",
    featured: true,
    visual: "rag",
    title: {
      pt: "Assistente de Conhecimento com IA (RAG)",
      en: "AI Knowledge Assistant (RAG)"
    },
    type: { pt: "IA · RAG · MVP", en: "AI · RAG · MVP" },
    description: {
      pt: "MVP de um assistente que responde a perguntas com base em documentos PDF. Combina busca semântica sobre os documentos com um modelo de linguagem para gerar respostas fiáveis, sempre com indicação da fonte.",
      en: "MVP of an assistant that answers questions based on PDF documents. It combines semantic search over the documents with a language model to produce reliable answers, always citing the source."
    },
    goal: {
      pt: "Permitir consultar uma base de conhecimento em linguagem natural, com respostas restritas ao conteúdo dos documentos e citações verificáveis — sem respostas inventadas.",
      en: "Make a knowledge base searchable in natural language, with answers grounded in the documents' content and verifiable citations — no made-up answers."
    },
    features: {
      pt: [
        "Upload de PDFs por drag & drop com estados de processamento",
        "Extração de texto, chunking com metadados e geração de embeddings",
        "Busca semântica/híbrida nos trechos dos documentos",
        "Respostas em Markdown com citação da fonte (ficheiro e página)",
        "Assume quando a resposta não está nos documentos",
        "Gestão de documentos: lista, estado e remoção com limpeza dos vetores"
      ],
      en: [
        "Drag & drop PDF upload with processing states",
        "Text extraction, chunking with metadata and embedding generation",
        "Semantic/hybrid search across document chunks",
        "Markdown answers with source citations (file and page)",
        "States clearly when the answer isn't in the documents",
        "Document management: list, status and deletion with vector cleanup"
      ]
    },
    tech: ["RAG", "LLM", "Embeddings", "Vector Search", "PDF Processing"],
    image: "",
    demo: "",
    code: ""
  },
  {
    id: "mp-studio-fitness",
    title: { pt: "MP Studio Fitness", en: "MP Studio Fitness" },
    type: { pt: "Website", en: "Website" },
    description: {
      pt: "Website desenvolvido para o MP Studio Fitness utilizando HTML, CSS e JavaScript, publicado e acessível online.",
      en: "Website built for MP Studio Fitness with HTML, CSS and JavaScript, deployed and live online."
    },
    goal: { pt: "", en: "" },
    features: { pt: [], en: [] },
    tech: ["HTML5", "CSS3", "JavaScript"],
    image: "",
    demo: "https://mpstudiofitness.netlify.app",
    code: ""
  },
  {
    id: "japa-portugal",
    title: { pt: "Japa Portugal", en: "Japa Portugal" },
    type: { pt: "Website", en: "Website" },
    description: {
      pt: "Projeto de desenvolvimento web criado com HTML, CSS e JavaScript, publicado e acessível online.",
      en: "Web development project built with HTML, CSS and JavaScript, deployed and live online."
    },
    goal: { pt: "", en: "" },
    features: { pt: [], en: [] },
    tech: ["HTML5", "CSS3", "JavaScript"],
    image: "",
    demo: "https://japaportugal.netlify.app",
    code: ""
  }
];
