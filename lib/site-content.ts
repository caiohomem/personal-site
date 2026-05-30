export type Locale = "en" | "pt"

type NavItem = {
  href: string
  label: string
}

type HeroContent = {
  availability: string
  eyebrow: string
  title: string
  description: string
  downloadEn: string
  downloadPt: string
  github: string
  linkedin: string
  stats: readonly [string, string][]
  profileTitle: string
  profileSubtitle: string
  profileBadge: string
  languageLabel: string
  languageValue: string
  focusLabel: string
  focusValue: string
}

type SectionCopy = {
  eyebrow: string
  title: string
  description: string
}

type AboutContent = SectionCopy & {
  paragraphs: readonly string[]
  cards: readonly [string, string][]
}

type PositioningContent = SectionCopy & {
  cards: readonly {
    title: string
    description: string
  }[]
}

type ProjectContent = SectionCopy & {
  items: readonly {
    title: string
    description: string
    tech: readonly string[]
    highlights: readonly string[]
    link: string
  }[]
}

type ExperienceContent = SectionCopy & {
  items: readonly {
    company: string
    role: string
    period: string
    focus: string
  }[]
  earlierCareerLabel: string
  earlierCareer: readonly string[]
}

type AiSystemsContent = SectionCopy & {
  steps: readonly string[]
  labels: readonly [string, string][]
}

type SkillsContent = SectionCopy & {
  groups: readonly {
    title: string
    skills: readonly string[]
  }[]
}

type ContactContent = {
  eyebrow: string
  title: string
  description: string
  email: string
  linkedin: string
  github: string
}

type FooterContent = {
  summary: string
  email: string
}

type SiteContent = {
  navItems: readonly NavItem[]
  hero: HeroContent
  about: AboutContent
  positioning: PositioningContent
  projects: ProjectContent
  experience: ExperienceContent
  aiSystems: AiSystemsContent
  skills: SkillsContent
  contact: ContactContent
  footer: FooterContent
}

export const locales = ["en", "pt"] as const

export const siteContent: Record<Locale, SiteContent> = {
  en: {
    navItems: [
      { href: "#about", label: "About" },
      { href: "#projects", label: "Projects" },
      { href: "#experience", label: "Experience" },
      { href: "#skills", label: "Skills" },
      { href: "#contact", label: "Contact" },
    ],
    hero: {
      availability: "Available for remote AI/startup/backend opportunities",
      eyebrow: "Caio Chagas",
      title: "Principal .NET Developer evolving into AI Engineering & Agentic Systems",
      description:
        "26 years building enterprise backend systems, now focused on AI-assisted software delivery, autonomous coding agents, LLM tool execution, RAG-ready memory and developer automation.",
      downloadEn: "Download CV EN",
      downloadPt: "Download CV PT",
      github: "View GitHub",
      linkedin: "Connect on LinkedIn",
      stats: [
        ["Experience", "26 years"],
        ["Primary Stack", "C# / .NET / Azure"],
        ["Current Focus", "AI engineering"],
      ],
      profileTitle: "Profile card",
      profileSubtitle: "Direct access to CVs in English and Portuguese",
      profileBadge: "Remote ready",
      languageLabel: "Languages",
      languageValue: "English and Portuguese",
      focusLabel: "Focus",
      focusValue: "Backend, AI and delivery",
    },
    about: {
      eyebrow: "About",
      title: "Senior backend credibility, now paired with AI-native execution",
      description:
        "Caio is a Principal .NET Developer and Backend Tech Lead with 26 years of experience across telecom, banking, shipping, insurance, pharmaceuticals, cloud platforms and enterprise systems.",
      paragraphs: [
        "His core background is C#, .NET, ASP.NET Core, SQL Server, REST APIs, WCF/SOAP, Azure, legacy modernization, system integration and backend architecture.",
        "He is now focused on AI Engineering, agentic systems, AI-assisted SDLC, autonomous coding agents, LLM tool execution and startup-oriented remote work.",
        "Portuguese native. English B2, actively improving toward C1.",
      ],
      cards: [
        ["Primary lens", "Backend systems that remain operational under pressure"],
        ["Current transition", "AI-assisted software delivery and autonomous workflows"],
        ["Best fit", "Remote startup roles, AI labs and contract projects"],
        ["Style", "High autonomy, pragmatic architecture, execution discipline"],
      ],
    },
    positioning: {
      eyebrow: "Core Positioning",
      title: "Balanced for enterprise reliability and startup velocity",
      description: "Four angles that show both senior backend depth and the AI engineering direction without drifting into hype.",
      cards: [
        {
          title: "Enterprise Backend Engineering",
          description:
            "C#, .NET, APIs, SQL Server, Azure, legacy modernization and high-complexity systems built for reliability.",
        },
        {
          title: "AI Engineering",
          description:
            "LLM integration, function calling, tool execution loops, RAG-ready memory and agentic workflows.",
        },
        {
          title: "Developer Automation",
          description:
            "AI-assisted SDLC, GitHub issue orchestration, verification loops, pull requests and execution summaries.",
        },
        {
          title: "Startup / Remote Builder",
          description:
            "Rapid experimentation, pragmatic architecture, product thinking and high-autonomy delivery for distributed teams.",
        },
      ],
    },
    projects: {
      eyebrow: "Featured Projects",
      title: "Projects that demonstrate agentic delivery and AI tool execution",
      description:
        "These projects give recruiters, startup founders and AI teams a concrete view of how Caio thinks about orchestration, memory, verification and software automation.",
      items: [
        {
          title: "Agent Foreman",
          link: "https://github.com/caiohomem/agent-foreman",
          description:
            "Mission control for AI coding agents that coordinates GitHub issues through planning, implementation, verification, pull request creation, persistent mission state and execution summaries for future memory.",
          tech: [
            "C#",
            ".NET",
            "ASP.NET Core Minimal API",
            "PostgreSQL",
            "Claude CLI",
            "Codex CLI",
            "GitHub CLI",
            "Next.js",
            "RAG-ready memory",
          ],
          highlights: [
            "Claude CLI planning into plan.md",
            "Codex CLI execution into codex-exec.log",
            "Test execution into tests.log",
            "PostgreSQL mission state store",
            "Quota-aware pause/resume",
            "Mission events and run summaries",
            "Read-only dashboard API",
            "Next.js dashboard frontend",
          ],
        },
        {
          title: "Assistente",
          link: "https://github.com/caiohomem/assistente",
          description:
            "AI assistant built with OpenAI Responses API, function calling and workflow automation for contacts, reminders, notes, drafts, templates and approvals.",
          tech: ["C#", ".NET", "OpenAI Responses API", "Function calling", "MediatR", "Workflow automation"],
          highlights: [
            "OpenAI Responses API integration",
            "Function calling loop",
            "Tool execution and result feedback to the model",
            "Domain functions for contacts, reminders and notes",
            "Drafts, templates and approval workflows",
            "Backend architecture for user-specific automation",
          ],
        },
      ],
    },
    experience: {
      eyebrow: "Experience",
      title: "Backend leadership across large-scale, high-stakes environments",
      description:
        "A timeline that emphasizes principal-level ownership, critical systems and delivery under enterprise constraints.",
      items: [
        {
          company: "Microsoft / Project Altice Portugal - DEO",
          role: "Principal Developer - .NET Backend",
          period: "Apr 2025 - Jun 2026",
          focus:
            "Backend development, legacy systems, critical features, Azure DevOps, Scrum and AI-assisted delivery with Copilot, Codex and Claude.",
        },
        {
          company: "Vodafone",
          role: "Tech Lead .NET Backend Developer",
          period: "Nov 2020 - Aug 2024",
          focus:
            "Built Rollout Tool from scratch, generic data structures, ASP.NET 8 APIs, SQL Server, Elsa Workflows, digital transformation for Vodafone radio area, RAN sharing with NOS and 2,500 towers context.",
        },
        {
          company: "Banco BPI",
          role: "Principal Software Developer",
          period: "Apr 2020 - Oct 2020",
          focus:
            "Legacy systems, production analysis and a monitoring system with Elastic Stack, InfluxDB and Grafana.",
        },
        {
          company: "Carlsberg Group",
          role: "Principal Software Developer",
          period: "Dec 2018 - Mar 2020",
          focus:
            ".NET Core, Azure Key Vault, Azure Cosmos DB, Azure Functions, React and Azure DevOps.",
        },
        {
          company: "Microsoft Corporation",
          role: "Senior Software Developer / Consultant",
          period: "Jan 2013 - Dec 2016",
          focus:
            "Azure, C#, multiprocessing framework, Rio 2016 Olympics websites supporting high traffic and integration between IBM RTC and Microsoft TFS.",
        },
      ],
      earlierCareerLabel: "Earlier Career",
      earlierCareer: ["MSC", "Janssen-Cilag", "Allianz", "KA Solution"],
    },
    aiSystems: {
      eyebrow: "AI / Agentic Systems",
      title: "From coding assistance to autonomous software delivery",
      description:
        "Caio’s current focus is the evolution from simple AI coding assistance toward orchestrated agentic systems that can plan, execute, verify, document and preserve execution memory. His work explores how agents can become part of the software delivery lifecycle while still keeping human review, traceability and engineering discipline.",
      steps: ["Issue", "Planner", "Executor", "Verifier", "Pull Request", "Summary", "Memory"],
      labels: [
        ["Signal in", "GitHub issue or request"],
        ["Output", "Plan, log, verification and memory"],
      ],
    },
    skills: {
      eyebrow: "Skills",
      title: "Grouped by the work he wants to be hired for",
      description:
        "This skill map keeps the backend depth visible while making the AI engineering direction explicit.",
      groups: [
        {
          title: "AI Engineering",
          skills: [
            "LLMs",
            "OpenAI API",
            "Claude",
            "Codex",
            "GitHub Copilot",
            "Function Calling",
            "Tool Execution",
            "RAG-ready Memory",
            "Agentic Workflows",
            "AI-assisted SDLC",
            "Prompt Engineering",
            "Rubric Design",
            "Multi-model Evaluation",
          ],
        },
        {
          title: "Backend",
          skills: [
            "C#",
            ".NET",
            "ASP.NET Core",
            "ASP.NET MVC",
            "REST APIs",
            "Web API",
            "WCF",
            "SOAP",
            "Entity Framework",
            "LINQ",
            "SQL Server",
            "MySQL",
          ],
        },
        {
          title: "Cloud & DevOps",
          skills: [
            "Azure",
            "Azure Functions",
            "Azure Key Vault",
            "Azure Cosmos DB",
            "Azure DevOps",
            "Docker",
            "Git",
            "GitHub",
            "CI/CD",
          ],
        },
        {
          title: "Architecture",
          skills: [
            "Legacy Modernization",
            "System Integration",
            "Domain-Driven Design",
            "Design Patterns",
            "API Architecture",
            "Workflow Automation",
            "Production Troubleshooting",
          ],
        },
        {
          title: "Frontend",
          skills: ["Next.js", "React", "JavaScript", "TypeScript", "HTML", "CSS", "Tailwind CSS"],
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Let's build AI-native software systems",
      description:
        "Open to remote startup projects, AI engineering roles, backend architecture, developer automation and agentic workflow experiments.",
      email: "Email Caio",
      linkedin: "LinkedIn",
      github: "GitHub",
    },
    footer: {
      summary: "Principal .NET Developer evolving into AI Engineering and agentic systems.",
      email: "Email",
    },
  },
  pt: {
    navItems: [
      { href: "#about", label: "Sobre" },
      { href: "#projects", label: "Projetos" },
      { href: "#experience", label: "Experiência" },
      { href: "#skills", label: "Competências" },
      { href: "#contact", label: "Contato" },
    ],
    hero: {
      availability: "Disponível para oportunidades remotas em AI/startup/backend",
      eyebrow: "Caio Chagas",
      title: "Principal .NET Developer em evolução para AI Engineering e Agentic Systems",
      description:
        "26 anos construindo sistemas backend empresariais, agora focado em entrega de software assistida por IA, agentes de codificação autônomos, execução de ferramentas com LLM, memória pronta para RAG e automação para desenvolvedores.",
      downloadEn: "Baixar CV EN",
      downloadPt: "Baixar CV PT",
      github: "Ver GitHub",
      linkedin: "Conectar no LinkedIn",
      stats: [
        ["Experiência", "26 anos"],
        ["Stack principal", "C# / .NET / Azure"],
        ["Foco atual", "AI engineering"],
      ],
      profileTitle: "Cartão de perfil",
      profileSubtitle: "Acesso direto aos CVs em inglês e português",
      profileBadge: "Pronto para remoto",
      languageLabel: "Idiomas",
      languageValue: "Inglês e português",
      focusLabel: "Foco",
      focusValue: "Backend, IA e entrega",
    },
    about: {
      eyebrow: "Sobre",
      title: "Credibilidade forte em backend, agora combinada com execução nativa em IA",
      description:
        "Caio é Principal .NET Developer e Backend Tech Lead com 26 anos de experiência em telecom, banca, shipping, seguros, farmacêutica, cloud e sistemas empresariais.",
      paragraphs: [
        "A base principal é C#, .NET, ASP.NET Core, SQL Server, REST APIs, WCF/SOAP, Azure, modernização de legados, integração de sistemas e arquitetura backend.",
        "Atualmente o foco está em AI Engineering, sistemas agentic, SDLC assistido por IA, agentes autônomos de codificação, execução de ferramentas com LLM e trabalho remoto orientado a startup.",
        "Nativo em português. Inglês B2, em evolução ativa para C1.",
      ],
      cards: [
        ["Lente principal", "Sistemas backend que continuam operacionais sob pressão"],
        ["Transição atual", "Entrega de software assistida por IA e fluxos autônomos"],
        ["Melhor encaixe", "Vagas remotas em startups, AI labs e projetos por contrato"],
        ["Estilo", "Alta autonomia, arquitetura pragmática, disciplina de execução"],
      ],
    },
    positioning: {
      eyebrow: "Posicionamento",
      title: "Equilíbrio entre confiabilidade corporativa e velocidade de startup",
      description:
        "Quatro ângulos que mostram profundidade backend sênior e a direção em AI engineering sem cair em hype.",
      cards: [
        {
          title: "Engenharia Backend Empresarial",
          description:
            "C#, .NET, APIs, SQL Server, Azure, modernização de legados e sistemas complexos construídos para confiabilidade.",
        },
        {
          title: "AI Engineering",
          description:
            "Integração com LLMs, function calling, loops de execução de ferramentas, memória pronta para RAG e workflows agentic.",
        },
        {
          title: "Automação de Desenvolvimento",
          description:
            "SDLC assistido por IA, orquestração de issues no GitHub, loops de verificação, pull requests e sumários de execução.",
        },
        {
          title: "Construtor para Startup / Remoto",
          description:
            "Experimentação rápida, arquitetura pragmática, pensamento de produto e entrega com alta autonomia para times distribuídos.",
        },
      ],
    },
    projects: {
      eyebrow: "Projetos em Destaque",
      title: "Projetos que demonstram entrega agentic e execução de ferramentas de IA",
      description:
        "Estes projetos dão a recrutadores, founders e times de IA uma visão concreta de como Caio pensa sobre orquestração, memória, verificação e automação de software.",
      items: [
        {
          title: "Agent Foreman",
          link: "https://github.com/caiohomem/agent-foreman",
          description:
            "Centro de comando para agentes de codificação com IA que coordena issues do GitHub através de planeamento, implementação, verificação, criação de pull request, estado persistente da missão e sumários de execução para memória futura.",
          tech: [
            "C#",
            ".NET",
            "ASP.NET Core Minimal API",
            "PostgreSQL",
            "Claude CLI",
            "Codex CLI",
            "GitHub CLI",
            "Next.js",
            "Memória pronta para RAG",
          ],
          highlights: [
            "Planeamento com Claude CLI para plan.md",
            "Execução com Codex CLI para codex-exec.log",
            "Execução de testes para tests.log",
            "Armazenamento de estado da missão em PostgreSQL",
            "Pause/resume com controlo de quota",
            "Eventos de missão e resumos de execução",
            "API de dashboard só de leitura",
            "Frontend de dashboard em Next.js",
          ],
        },
        {
          title: "Assistente",
          link: "https://github.com/caiohomem/assistente",
          description:
            "Assistente de IA construído com OpenAI Responses API, function calling e automação de workflows para contactos, lembretes, notas, rascunhos, templates e aprovações.",
          tech: ["C#", ".NET", "OpenAI Responses API", "Function calling", "MediatR", "Automação de workflows"],
          highlights: [
            "Integração com OpenAI Responses API",
            "Loop de function calling",
            "Execução de ferramentas e feedback de resultados para o modelo",
            "Funções de domínio para contactos, lembretes e notas",
            "Rascunhos, templates e fluxos de aprovação",
            "Arquitetura backend para automação por utilizador",
          ],
        },
      ],
    },
    experience: {
      eyebrow: "Experiência",
      title: "Liderança backend em ambientes grandes e de alto risco",
      description:
        "Uma timeline que destaca ownership ao nível principal, sistemas críticos e entrega sob restrições empresariais.",
      items: [
        {
          company: "Microsoft / Project Altice Portugal - DEO",
          role: "Principal Developer - .NET Backend",
          period: "Abr 2025 - Jun 2026",
          focus:
            "Desenvolvimento backend, sistemas legados, funcionalidades críticas, Azure DevOps, Scrum e entrega assistida por IA com Copilot, Codex e Claude.",
        },
        {
          company: "Vodafone",
          role: "Tech Lead .NET Backend Developer",
          period: "Nov 2020 - Ago 2024",
          focus:
            "Construção do Rollout Tool do zero, estruturas genéricas de dados, APIs ASP.NET 8, SQL Server, Elsa Workflows, transformação digital na área de rádio da Vodafone, partilha RAN com a NOS e contexto de 2.500 torres.",
        },
        {
          company: "Banco BPI",
          role: "Principal Software Developer",
          period: "Abr 2020 - Out 2020",
          focus:
            "Sistemas legados, análise de produção e um sistema de monitorização com Elastic Stack, InfluxDB e Grafana.",
        },
        {
          company: "Carlsberg Group",
          role: "Principal Software Developer",
          period: "Dez 2018 - Mar 2020",
          focus:
            ".NET Core, Azure Key Vault, Azure Cosmos DB, Azure Functions, React e Azure DevOps.",
        },
        {
          company: "Microsoft Corporation",
          role: "Senior Software Developer / Consultant",
          period: "Jan 2013 - Dez 2016",
          focus:
            "Azure, C#, framework de multiprocessing, websites dos Jogos Rio 2016 com alto tráfego e integração entre IBM RTC e Microsoft TFS.",
        },
      ],
      earlierCareerLabel: "Carreira anterior",
      earlierCareer: ["MSC", "Janssen-Cilag", "Allianz", "KA Solution"],
    },
    aiSystems: {
      eyebrow: "AI / Agentic Systems",
      title: "Da assistência de código à entrega autónoma de software",
      description:
        "O foco atual de Caio é a evolução de assistência simples de IA para sistemas agentic orquestrados que conseguem planear, executar, verificar, documentar e preservar memória de execução. O trabalho explora como agentes podem fazer parte do ciclo de entrega de software mantendo revisão humana, rastreabilidade e disciplina de engenharia.",
      steps: ["Issue", "Planner", "Executor", "Verifier", "Pull Request", "Summary", "Memory"],
      labels: [
        ["Sinal de entrada", "Issue ou pedido no GitHub"],
        ["Saída", "Plano, logs, verificação e memória"],
      ],
    },
    skills: {
      eyebrow: "Competências",
      title: "Agrupadas pelo trabalho para o qual quer ser contratado",
      description:
        "Este mapa de competências mantém a profundidade backend visível enquanto torna explícita a direção em AI engineering.",
      groups: [
        {
          title: "AI Engineering",
          skills: [
            "LLMs",
            "OpenAI API",
            "Claude",
            "Codex",
            "GitHub Copilot",
            "Function Calling",
            "Tool Execution",
            "RAG-ready Memory",
            "Agentic Workflows",
            "AI-assisted SDLC",
            "Prompt Engineering",
            "Rubric Design",
            "Multi-model Evaluation",
          ],
        },
        {
          title: "Backend",
          skills: [
            "C#",
            ".NET",
            "ASP.NET Core",
            "ASP.NET MVC",
            "REST APIs",
            "Web API",
            "WCF",
            "SOAP",
            "Entity Framework",
            "LINQ",
            "SQL Server",
            "MySQL",
          ],
        },
        {
          title: "Cloud & DevOps",
          skills: [
            "Azure",
            "Azure Functions",
            "Azure Key Vault",
            "Azure Cosmos DB",
            "Azure DevOps",
            "Docker",
            "Git",
            "GitHub",
            "CI/CD",
          ],
        },
        {
          title: "Architecture",
          skills: [
            "Legacy Modernization",
            "System Integration",
            "Domain-Driven Design",
            "Design Patterns",
            "API Architecture",
            "Workflow Automation",
            "Production Troubleshooting",
          ],
        },
        {
          title: "Frontend",
          skills: ["Next.js", "React", "JavaScript", "TypeScript", "HTML", "CSS", "Tailwind CSS"],
        },
      ],
    },
    contact: {
      eyebrow: "Contato",
      title: "Vamos construir sistemas de software nativos de IA",
      description:
        "Aberto a projetos remotos de startup, vagas em AI engineering, arquitetura backend, automação para developers e experimentos com workflows agentic.",
      email: "Enviar email",
      linkedin: "LinkedIn",
      github: "GitHub",
    },
    footer: {
      summary: "Principal .NET Developer em evolução para AI Engineering e sistemas agentic.",
      email: "Email",
    },
  },
} as const
