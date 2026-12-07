import Reveal from "@/components/Reveal";

export default function ProjectsSection() {
    const projects = [
        {
        title: "AgentFlow",
        description: "Multi-agent AI research and report generation system built with LangGraph. Orchestrates specialized Research, Analyst, Writer, and Reviewer agents with conditional routing, quality evaluation, and iterative revision workflows.",
        tech: [
            "Python",
            "LangChain",
            "LangGraph",
            "Gemini",
            "Tavily",
            "FastAPI",
            "Streamlit"
        ],
        colors: "from-violet-500 to-purple-600",
        link: "https://agentflow-xlvwf6hd6f4nvzhsonsmbc.streamlit.app",
        linkColor: "purple",
        icon: (
            <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v3m0 12v3M5.636 5.636l2.121 2.121m8.486 8.486 2.121 2.121M3 12h3m12 0h3M5.636 18.364l2.121-2.121m8.486-8.486 2.121-2.121M12 9a3 3 0 100 6 3 3 0 000-6z" />
            </svg>
        )
    },
    {
        title: "DocuMind",
        description: "AI-powered document intelligence platform using Retrieval-Augmented Generation (RAG). Supports PDF, DOCX, and TXT documents, semantic search, vector embeddings, contextual retrieval, source citations, and grounded Gemini responses with hallucination-aware abstention.",
        tech: [
            "Python",
            "FastAPI",
            "React.js",
            "TypeScript",
            "LangChain",
            "ChromaDB",
            "Gemini",
            "Sentence Transformers"
        ],
        colors: "from-cyan-500 to-blue-600",
        link: "https://frontend-lime-five-42.vercel.app/",
        linkColor: "blue",
        icon: (
            <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 3h7l5 5v13H7a2 2 0 01-2-2V5a2 2 0 012-2z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 3v5h5M9 13h6M9 17h6" />
            </svg>
        )
    },
        {
            title: "Education ERP",
            description: "Developed a comprehensive Education ERP for managing students, guardians, hostel, attendance, academics, examinations, and administrative workflows.",
            tech: ["React.js", "Node.js", "Express.js", "PostgreSQL", "TailwindCSS"],
            colors: "from-green-500 to-green-600",
            link: "/education-erp",
            linkColor: "green",
            icon: (
                <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
            )
        },
        {
            title: "Teleconsultation Website",
            description: "Multispecialty hospital platform for remote consultation via video conferencing, enabling seamless doctor-patient interactions.",
            tech: ["React.js", "Node.js", "Express.js", "Jitsi", "TailwindCSS"],
            colors: "from-blue-500 to-blue-600",
            link: "/teleconsultation",
            linkColor: "blue",
            icon: (
                <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                </svg>
            )
        },
        // {
        //     title: "AgriTradeX Bidding System",
        //     description: "India's trusted marketplace for agri commodities connecting FPOs, millers, traders, exporters, and importers with integrated payment solutions.",
        //     tech: ["React Native", "React.js", "NestJS", "TailwindCSS"],
        //     colors: "from-green-500 to-green-600",
        //     link: "#",
        //     linkColor: "green",
        //     icon: (
        //         <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        //             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
        //         </svg>
        //     )
        // },
        // {
        //     title: "CG Minor Forest Marketplace",
        //     description: "Marketplace platform for forest produce products, connecting producers and buyers in the forestry sector.",
        //     tech: ["Next.js", "TailwindCSS"],
        //     colors: "from-emerald-500 to-emerald-600",
        //     link: "#",
        //     linkColor: "emerald",
        //     icon: (
        //         <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        //             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        //         </svg>
        //     )
        // },
        {
            title: "Dentgist",
            description: "Comprehensive dental consultation website providing seamless appointment booking and patient management system.",
            tech: ["MongoDB", "Express.js", "React.js", "Node.js"],
            colors: "from-indigo-500 to-indigo-600",
            link: "https://dentgist.com/",
            linkColor: "indigo",
            icon: (
                <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
            )
        },
        {
            title: "Onewiththenature",
            description: "Portfolio website for a remote villa in Bangalore, showcasing luxury accommodation with stunning natural surroundings and modern amenities.",
            tech: ["MongoDB", "Express.js", "React.js", "Node.js"],
            colors: "from-teal-500 to-teal-600",
            link: "https://www.onewiththenature.com/",
            linkColor: "teal",
            icon: (
                <svg className="w-16 h-16 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
            )
        }
    ];

    return (
        <section id="projects" className="py-24 sm:py-32">
            <div className="content-width">
                <Reveal>
                    <div className="eyebrow">03 / Selected work</div>
                    <h2 className="section-title">Built to solve.</h2>
                </Reveal>
                <div className="mt-14 grid gap-x-8 gap-y-12 md:grid-cols-2">
                    {projects.map((project, index) => (
                        <Reveal key={index} delay={(index % 2) * 120}>
                        <div className="project-card group">
                            <div className={`relative flex h-64 items-center justify-center overflow-hidden rounded-[28px] bg-gradient-to-br ${project.colors}`}>
                                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, white 1px, transparent 1px)", backgroundSize: "18px 18px" }} />
                                <div className="project-art transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3">{project.icon}</div>
                                {project.link && (
                                    <div className="absolute inset-0 flex items-center justify-center bg-black/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                                        <a
                                            href={project.link}
                                            target={project.link.startsWith("/") ? undefined : "_blank"}
                                            rel={project.link.startsWith("/") ? undefined : "noopener noreferrer"}
                                            className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-[#171816] shadow-xl"
                                        >
                                            {project.link.startsWith("/") ? "View Project" : "View Live Site"}
                                        </a>
                                    </div>
                                )}
                            </div>
                            <div className="px-2 pt-6">
                                <div className="mb-3 flex items-center justify-between">
                                    <h3 className="text-2xl font-semibold tracking-tight">
                                        {project.title}
                                    </h3>
                                    {project.link && (
                                        <a
                                            href={project.link}
                                            target={project.link.startsWith("/") ? undefined : "_blank"}
                                            rel={project.link.startsWith("/") ? undefined : "noopener noreferrer"}
                                            className="grid h-9 w-9 place-items-center rounded-full border transition-transform hover:-translate-y-1"
                                            style={{ borderColor: "var(--line)", color: "var(--accent)" }}
                                        >
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                            </svg>
                                        </a>
                                    )}
                                </div>
                                <p className="mb-5 text-sm leading-7" style={{ color: "var(--muted)" }}>
                                    {project.description}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                    {project.tech.map((tech, techIndex) => (
                                        <span
                                            key={techIndex}
                                            className="border-b pb-1 text-xs font-medium"
                                            style={{ borderColor: "var(--line)", color: "var(--muted)" }}
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
