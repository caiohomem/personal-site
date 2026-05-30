export const navItems = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
] as const

export const heroLinks = {
  resume: "/Caio_Chagas_CV_EN.pdf",
  resumeEn: "/Caio_Chagas_CV_EN.pdf",
  resumePt: "/Caio_Chagas_CV_PT.pdf",
  github: "https://github.com/caiohomem",
  linkedin: "https://www.linkedin.com/in/caiohb/",
  email: "mailto:caio.work@gmail.com",
}

export const positioningCards = [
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
] as const

export const projects = [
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
] as const

export const experience = [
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
] as const

export const earlierCareer = ["MSC", "Janssen-Cilag", "Allianz", "KA Solution"] as const

export const skillGroups = [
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
      "TeamCity",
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
] as const

export const contactLinks = {
  email: "caio.work@gmail.com",
  linkedin: "https://www.linkedin.com/in/caiohb/",
  github: "https://github.com/caiohomem",
}
