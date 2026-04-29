export type Persona = {
  id: string
  title: string
  role: string
  description: string
  color: string
  colorClass: string
  image: string
  skills: string[]
  certificates: {
    name: string
    description: string
    category: string
    image?: string
    link?: string
  }[]
  projects: {
    name: string
    description: string
    tech: string[]
    image?: string
    link?: string
  }[]
}

export const personas: Persona[] = [
  {
    id: "developer",
    title: "Desenvolvedor",
    role: "Full Stack Developer",
    description:
      "Desenvolvedor de software focado em criar solucoes web escalaveis e eficientes. Experiencia com React, Node.js, APIs REST e integracao de sistemas.",
    color: "var(--persona-dev)",
    colorClass: "text-persona-dev",
    image: "/developer-persona.jpg",
    skills: [
      "JavaScript / TypeScript",
      "React.js",
      "Node.js",
      "Express",
      "MySQL",
      "HTML5 / CSS3 / Bootstrap",
      "Git / GitHub",
      "APIs REST",
      "Python",
    ],
    certificates: [
      {
        name: "Informatica Basica",
        description:
          "Certificacao em competencias digitais fundamentais, incluindo uso de sistemas operacionais, produtividade com ferramentas de escritorio, organizacao de arquivos e navegacao segura.",
        category: "Fundamentos",
        image: "/certificates/informatica-basica.jpg",
        link: "https://exemplo.com/certificado",
      },
      {
        name: "HackaMT ed TGA",
        description:
          "Participacao em iniciativa de inovacao e tecnologia (HackaMT), com desenvolvimento de raciocinio logico, colaboracao em equipe, resolucao de problemas e aplicacao pratica de conhecimentos digitais.",
        category: "Inovacao",
        image: "/certificates/informatica-basica.jpg",
      },
    ],
    projects: [
      {
        name: "Plataforma de Agendamento de Postagens",
        description:
          "Sistema multiplataforma para agendamento de posts no TikTok e Meta com dashboard, autenticacao e gerenciamento de contas.",
        tech: ["React", "MySQL", "APIs TikTok/Meta"],
        image: "/projects/agendamento-posts.jpg",
        link: "https://github.com/seuusuario/agendamento-posts",
      },
      {
        name: "Aplicativo de Aprendizado de IA",
        description:
          "Desenvolvimento em Python com comunicacao entre chatbots e estrutura modular para aprendizado.",
        tech: ["Python", "IA", "Chatbots"],
        image: "/projects/agendamento-posts.jpg",
      },
      {
        name: "Sistema para Produtores Rurais",
        description:
          "Plataforma conectando agricultores a orgaos governamentais com mapeamento de produtores no Mato Grosso.",
        tech: ["React", "Node.js", "MySQL"],
        image: "/projects/agendamento-posts.jpg",
        link: "https://github.com/seuusuario/produtores-rurais",
      },
      {
        name: "Servidor OTServer Pokemon",
        description:
          "Desenvolvimento de site com Pokedex e mecanicas do jogo para o Psoul Server.",
        tech: ["HTML", "Bootstrap", "CSS"],
        image: "/projects/agendamento-posts.jpg",
      },
    ],
  },
  {
    id: "cybersecurity",
    title: "Ciberseguranca",
    role: "Cybersecurity Specialist",
    description:
      "Especialista em seguranca da informacao com foco em protecao digital, analise de ameacas e implementacao de medidas preventivas para ambientes corporativos.",
    color: "var(--persona-cyber)",
    colorClass: "text-persona-cyber",
    image: "/security-persona.jpg",
    skills: [
      "Analise de Vulnerabilidades",
      "Seguranca de Redes",
      "Criptografia",
      "Gestao de Riscos",
      "Conformidade e Auditoria",
      "Resposta a Incidentes",
      "Seguranca em Cloud",
      "Ethical Hacking",
    ],
    certificates: [
      {
        name: "Conhecimentos de Ciberseguranca: Terminologias",
        description:
          "Certificacao sobre conceitos e terminologias essenciais de ciberseguranca, abordando linguagem tecnica da area para melhor entendimento de riscos, controles e protecao digital.",
        category: "Fundamentos",
        image: "/certificates/ciberseguranca.jpg",
      },
      {
        name: "Fundamentos de Ciberseguranca",
        description:
          "Formacao base em seguranca da informacao, cobrindo principios como confidencialidade, integridade e disponibilidade, alem de ameacas comuns e medidas preventivas.",
        category: "Fundamentos",
        image: "/certificates/ciberseguranca.jpg",
      },
      {
        name: "Fundamentos para uma Carreira em Ciberseguranca",
        description:
          "Capacitacao focada em trilha profissional de ciberseguranca, com visao de mercado, principais funcoes da area, competencias tecnicas e desenvolvimento de carreira. Microsoft e LinkedIn.",
        category: "Carreira",
        image: "/certificates/ciberseguranca.jpg",
        link: "https://exemplo.com/certificado-carreira",
      },
      {
        name: "Panorama das Ameacas a Ciberseguranca",
        description:
          "Curso sobre cenario atual de ameacas ciberneticas, incluindo tipos de ataques, vetores de invasao e estrategias de mitigacao para ambientes pessoais e corporativos.",
        category: "Ameacas",
        image: "/certificates/ciberseguranca.jpg",
      },
    ],
    projects: [
      {
        name: "Analise de Seguranca em Aplicacoes Web",
        description:
          "Implementacao de boas praticas de seguranca em projetos pessoais, incluindo autenticacao segura e protecao contra ataques comuns.",
        tech: ["OWASP", "Autenticacao", "Criptografia"],
      },
      {
        name: "Estudos em Ethical Hacking",
        description:
          "Praticas de pentesting e analise de vulnerabilidades em ambientes controlados para desenvolvimento de habilidades defensivas.",
        tech: ["Kali Linux", "Metasploit", "Nmap"],
      },
    ],
  },
  {
    id: "telecom",
    title: "Telecomunicacoes",
    role: "Telecom Technician",
    description:
      "Tecnico especializado em instalacao e manutencao de redes de fibra optica, configuracao de equipamentos de rede e suporte tecnico em campo.",
    color: "var(--persona-telecom)",
    colorClass: "text-persona-telecom",
    image: "/telecom-persona.jpg",
    skills: [
      "Fibra Optica",
      "Redes de Computadores",
      "Configuracao de Roteadores",
      "Diagnostico de Conectividade",
      "Infraestrutura de Telecom",
      "Seguranca do Trabalho (NR10/NR35)",
      "Atendimento ao Cliente",
      "Fusao de Fibra",
    ],
    certificates: [
      {
        name: "Fibra Optica do Zero",
        description:
          "Curso introdutorio sobre fundamentos de fibra optica, incluindo conceitos de transmissao, tipos de cabos, boas praticas de instalacao e nocoes de manutencao basica.",
        category: "Fibra Optica",
        image: "/certificates/fibra-optica.jpg",
      },
      {
        name: "Redes de Fibras Opticas",
        description:
          "Formacao em redes opticas com foco em infraestrutura, topologias, componentes, instalacao e suporte tecnico para comunicacao de dados em alta performance.",
        category: "Fibra Optica",
        image: "/certificates/fibra-optica.jpg",
        link: "https://exemplo.com/certificado-fibra",
      },
      {
        name: "Dominando Ping",
        description:
          "Capacitacao pratica em diagnostico de conectividade de rede usando comandos de teste (como ping), com enfase em identificacao de falhas, latencia e comunicacao entre dispositivos.",
        category: "Redes",
      },
      {
        name: "NR10",
        description:
          "Capacitacao em seguranca em instalacoes e servicos em eletricidade, conforme NR-10, abrangendo prevencao de acidentes, analise de risco e praticas seguras de trabalho.",
        category: "Seguranca",
      },
      {
        name: "NE35",
        description:
          "Certificacao tecnica voltada para procedimentos operacionais e seguranca em atividades especificas da norma/treinamento NE35, reforcando conformidade e prevencao de riscos.",
        category: "Seguranca",
      },
      {
        name: "Atendimento Encantador",
        description:
          "Certificacao voltada para excelencia no atendimento ao cliente, com foco em empatia, comunicacao assertiva e criacao de experiencias positivas.",
        category: "Atendimento",
      },
      {
        name: "Cultura do Encantamento",
        description:
          "Formacao sobre cultura de servico e relacionamento com o cliente, destacando postura proativa, mentalidade de qualidade e praticas para superar expectativas no atendimento.",
        category: "Atendimento",
      },
    ],
    projects: [
      {
        name: "Instalacao de Redes FTTH",
        description:
          "Experiencia pratica em instalacao de redes Fiber to the Home, incluindo fusao de fibra, configuracao de ONTs e roteadores.",
        tech: ["FTTH", "Fusao", "OLT/ONT"],
      },
      {
        name: "Manutencao Preventiva de Redes",
        description:
          "Diagnostico e resolucao de problemas de conectividade em campo, garantindo qualidade de servico para clientes.",
        tech: ["OTDR", "Power Meter", "Diagnostico"],
      },
    ],
  },
]

export const profileInfo = {
  name: "Daniel Soares de Oliveira",
  location: "Mato Grosso, Brasil",
  email: "seuemail@email.com",
  phone: "(00) 00000-0000",
  github: "github.com/seuusuario",
  linkedin: "linkedin.com/in/seuusuario",
  education: "Ciencia da Computacao (Conclusao prevista: 2026)",
  languages: [
    { name: "Portugues", level: "Nativo" },
    { name: "Ingles", level: "Intermediario (em desenvolvimento)" },
  ],
  additionalInfo: [
    "Interesse em desenvolvimento de startups",
    "Experiencia com projetos proprios",
    "Facilidade para aprendizado rapido",
  ],
}
