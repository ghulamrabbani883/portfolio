
import Reveal from "@/components/Reveal";

export default function AboutSection() {
    return (
        <section id="about" className="py-24 sm:py-32">
            <div className="content-width">
                <Reveal>
                    <div className="eyebrow">01 / About</div>
                    <h2 className="section-title max-w-[800px]">Engineering with purpose, from idea to impact.</h2>
                    <p className="section-copy mt-8 max-w-[760px] text-lg">
                        I&apos;m a Software Engineer focused on building end-to-end
                        software products and intelligent applications. From designing
                        scalable backend architectures and developing full-stack
                        platforms to implementing RAG pipelines and multi-agent AI
                        systems, I enjoy solving complex engineering challenges
                        through practical, maintainable, and scalable solutions.
                    </p>
                </Reveal>

                <div className="mt-14 grid border-y md:grid-cols-3" style={{ borderColor: "var(--line)" }}>
                    {[
                        ["01", "Full-Stack Product Engineering", "Developing end-to-end applications using React, Next.js, Node.js, Python, REST APIs, and relational and NoSQL databases."],
                        ["02", "AI & Intelligent Systems", "Building AI-powered applications using LLMs, Retrieval-Augmented Generation, vector databases, LangChain, LangGraph, and multi-agent architectures."],
                        ["03", "System Architecture", "Designing maintainable architectures, optimizing workflows, building reliable APIs, and engineering solutions for complex business requirements."]
                    ].map(([number, title, copy], index) => (
                        <Reveal key={title} delay={index * 120}>
                            <article className="group h-full py-8 md:px-8 md:py-10" style={{ borderColor: "var(--line)", borderRight: index < 2 ? "1px solid var(--line)" : undefined }}>
                                <span className="font-mono text-xs" style={{ color: "var(--accent)" }}>{number}</span>
                                <h3 className="mt-8 text-xl font-semibold">{title}</h3>
                                <p className="mt-4 text-sm leading-7" style={{ color: "var(--muted)" }}>{copy}</p>
                            </article>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
