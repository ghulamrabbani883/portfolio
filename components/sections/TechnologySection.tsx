
import Reveal from "@/components/Reveal";

export default function TechnologySection() {
    const technologies = {
        "Frontend Development": {
            icon: "M12 2L2 7v10l10 5 10-5V7L12 2zM12 4.2L20.3 8 12 11.8 3.7 8 12 4.2zM4 9.5l7 3.5v7l-7-3.5v-7zm16 0v7l-7 3.5v-7l7-3.5z",
            items: [
                "JavaScript",
                "TypeScript",
                "React.js",
                "Next.js",
                "Redux Toolkit",
                "TailwindCSS",
                "HTML5",
                "CSS3",
                "Streamlit"
            ]
        },

        "Backend & API Engineering": {
            icon: "M4 6h16v2H4V6zm0 5h16v2H4v-2zm0 5h16v2H4v-2z",
            items: [
                "Node.js",
                "Express.js",
                "Python",
                "FastAPI",
                "REST APIs",
                "Pydantic",
                "SQLAlchemy",
                "BullMQ",
                "Redis"
            ]
        },

        "Generative AI & LLM Engineering": {
            icon: "M12 2a7 7 0 00-7 7v1a4 4 0 00-2 3.5A4.5 4.5 0 007.5 18H9v2h6v-2h1.5a4.5 4.5 0 004.5-4.5A4 4 0 0019 10V9a7 7 0 00-7-7z",
            items: [
                "LLM Integration",
                "RAG",
                "LangChain",
                "LangGraph",
                "AI Agents",
                "Multi-Agent Systems",
                "Prompt Engineering",
                "Embeddings",
                "Semantic Search",
                "MCP"
            ]
        },

        "Databases & Data Engineering": {
            icon: "M3 4h18v16H3V4zm2 2v12h14V6H5zm2 2h10v2H7V8zm0 4h10v2H7v-2z",
            items: [
                "PostgreSQL",
                "MongoDB",
                "MySQL",
                "Redis",
                "ChromaDB",
                "Vector Databases",
                "SQLAlchemy",
                "Database Optimization"
            ]
        },

        "Cloud, DevOps & Infrastructure": {
            icon: "M6 19a4 4 0 01-.5-7.97A7 7 0 0119 9a5 5 0 01-.5 9.97H6z",
            items: [
                "Docker",
                "Kubernetes",
                "AWS",
                "GitHub Actions",
                "CI/CD",
                "Vercel",
                "Cloudflare",
                "VPS",
                "Linux"
            ]
        },

        "Development & Engineering Tools": {
            icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z",
            items: [
                "Git",
                "GitHub",
                "Postman",
                "Pytest",
                "Vitest",
                "LangSmith",
                "Payment Integration",
                "API Testing"
            ]
        }
    };

    const coreCompetencies = [
        "Full-Stack Application Development",
        "Generative AI Application Development",
        "RAG Pipeline Architecture",
        "Multi-Agent Workflow Orchestration",
        "MCP & AI Tool Security",
        "Backend System Design",
        "REST API Architecture",
        "Database Design & Optimization",
        "Asynchronous Job Processing",
        "CI/CD & Cloud Deployment",
        "Application Security",
        "Performance Optimization"
    ];

    return (
        <section id="technologies" className="py-24 sm:py-32" style={{ background: "var(--surface)" }}>
            <div className="content-width">
                <Reveal>
                    <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
                        <div>
                            <div className="eyebrow">02 / Expertise</div>
                            <h2 className="section-title">Tools of the craft.</h2>
                        </div>
                        <p className="section-copy max-w-[420px]">
                            Technologies, frameworks, and engineering practices I use to build
                            scalable applications, backend systems, and practical AI solutions.
                        </p>
                    </div>
                </Reveal>

                <div className="mt-14 grid gap-px border md:grid-cols-2 lg:grid-cols-3" style={{ borderColor: "var(--line)", background: "var(--line)" }}>
                    {Object.entries(technologies).map(([category, { icon, items }], index) => (
                        <Reveal key={category} delay={(index % 3) * 100}>
                            <div className="skill-card group h-full p-7 transition-colors duration-300 hover:bg-[var(--accent-soft)]" style={{ background: "var(--surface)" }}>
                                <div className="mb-6 flex items-center">
                                    <div className="skill-icon mr-4 grid h-11 w-11 place-items-center rounded-full" style={{ background: "var(--accent-soft)", color: "var(--accent)" }}>
                                        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={icon} />
                                        </svg>
                                    </div>
                                    <h3 className="max-w-[220px] text-base font-semibold">{category}</h3>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {items.map((item) => (
                                        <div key={item} className="rounded-full border px-3 py-1.5 text-xs" style={{ borderColor: "var(--line)", color: "var(--muted)" }}>
                                            {item}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </Reveal>
                    ))}
                </div>

                {/* Core Competencies */}
                <div className="mt-16">
                    <div className="border-t border-b py-8" style={{ borderColor: "var(--line)" }}>
                        <h3 className="mb-6 font-mono text-xs uppercase tracking-[0.18em]" style={{ color: "var(--accent)" }}>
                            Core Competencies
                        </h3>

                        <div className="flex flex-wrap gap-x-8 gap-y-3">
                            {coreCompetencies.map((skill) => (
                                <span
                                    key={skill}
                                    className="text-sm font-medium"
                                >
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
