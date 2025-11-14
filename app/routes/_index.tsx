import type { MetaFunction } from "@remix-run/cloudflare";

export const meta: MetaFunction = () => {
  return [
    { title: "ChromaFlow Agent - AI-Powered Autonomous Agent Platform" },
    { name: "description", content: "ChromaFlow Agent is an advanced AI-powered platform for building and deploying autonomous agents with browser automation, file management, and intelligent task execution." },
  ];
};

export default function Index() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background">
      <main className="container mx-auto px-4 py-16">
        <div className="flex flex-col items-center gap-12 text-center">
          <header className="flex flex-col items-center gap-6 max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted px-4 py-2 text-sm text-muted-foreground">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Powered by Claude AI
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground">
              ChromaFlow Agent
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl leading-relaxed">
              Advanced AI-powered autonomous agent platform for intelligent task execution, browser automation, and seamless workflow orchestration
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 mt-6">
              <a
                href="/api/chat"
                className="inline-flex items-center justify-center rounded-lg bg-primary px-8 py-3 text-base font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                Get Started
              </a>
              <a
                href="https://github.com/TypeTenzinHoTT/chromaflow"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center rounded-lg border border-border bg-background px-8 py-3 text-base font-medium text-foreground hover:bg-accent transition-colors"
              >
                View on GitHub
              </a>
            </div>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 w-full max-w-5xl">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="flex flex-col gap-3 rounded-lg border border-border bg-card p-6 text-left hover:shadow-lg transition-shadow"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-card-foreground">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-16 rounded-lg border border-border bg-card p-8 max-w-3xl">
            <h2 className="text-2xl font-bold text-card-foreground mb-4">
              Enterprise-Ready Features
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-left">
              {enterpriseFeatures.map((feature) => (
                <li key={feature} className="flex items-center gap-2 text-muted-foreground">
                  <svg
                    className="h-5 w-5 text-primary flex-shrink-0"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M5 13l4 4L19 7"></path>
                  </svg>
                  <span className="text-sm">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <footer className="mt-16 text-sm text-muted-foreground">
            <p>Built with Remix, Cloudflare Workers, and Claude AI</p>
          </footer>
        </div>
      </main>
    </div>
  );
}

const features = [
  {
    title: "Browser Automation",
    description: "Navigate websites, extract data, fill forms, and automate complex web workflows with intelligent browser control.",
    icon: (
      <svg
        className="h-6 w-6 text-primary"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"></path>
      </svg>
    ),
  },
  {
    title: "Intelligent Task Execution",
    description: "Leverage Claude AI to understand context, make decisions, and execute complex multi-step tasks autonomously.",
    icon: (
      <svg
        className="h-6 w-6 text-primary"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"></path>
      </svg>
    ),
  },
  {
    title: "Workflow Orchestration",
    description: "Build and deploy sophisticated workflows with real-time monitoring, error handling, and seamless integrations.",
    icon: (
      <svg
        className="h-6 w-6 text-primary"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path d="M4 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1H5a1 1 0 01-1-1v-3zM14 16a1 1 0 011-1h4a1 1 0 011 1v3a1 1 0 01-1 1h-4a1 1 0 01-1-1v-3z"></path>
      </svg>
    ),
  },
];

const enterpriseFeatures = [
  "Multi-tenant architecture",
  "Role-based access control",
  "Comprehensive monitoring",
  "Production-ready deployment",
  "Secure credential management",
  "Audit logging",
  "Scalable infrastructure",
  "Real-time streaming",
];
