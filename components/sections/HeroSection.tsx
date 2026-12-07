
import Image from "next/image";

export default function HeroSection() {
    return (
        <section id="home" className="relative min-h-screen overflow-hidden pt-32">
            <div className="content-width grid min-h-[calc(100vh-128px)] items-center gap-12 pb-16 lg:grid-cols-[1.15fr_.85fr]">
                <div className="relative z-10">
                    <div className="reveal-up eyebrow">Software Engineer</div>
                    <h1 className="reveal-up delay-1 mt-7 max-w-[760px] text-[clamp(58px,8vw,112px)] font-[650] leading-[0.88] tracking-[-0.072em]" style={{ color: "var(--foreground)" }}>
                        I build <span className="text-[#f06449] italic">digital</span><br />systems.
                    </h1>
                    <h2 className="reveal-up delay-2 mt-8 text-lg font-medium sm:text-xl" style={{ color: "var(--foreground)" }}>
                        Full-Stack & AI Engineering
                    </h2>
                    <p className="reveal-up delay-2 section-copy mt-5 max-w-[610px] text-base sm:text-lg">
                        I build scalable full-stack applications and intelligent AI-powered systems,
                        transforming complex requirements into practical software solutions. My
                        experience spans product engineering, backend architecture, REST APIs,
                        Retrieval-Augmented Generation (RAG), and multi-agent AI workflows.
                    </p>
                    <div className="reveal-up delay-3 mt-9 flex flex-col gap-3 sm:flex-row">
                        <a href="#projects" className="group inline-flex items-center justify-center gap-3 rounded-full bg-[#f06449] px-6 py-4 text-sm font-semibold text-white transition-transform hover:-translate-y-1">
                            Explore my work
                            <span className="transition-transform group-hover:translate-x-1">→</span>
                        </a>
                        <a href="#contact" className="inline-flex items-center justify-center rounded-full border px-6 py-4 text-sm font-semibold transition-colors hover:bg-[var(--foreground)] hover:text-[var(--background)]" style={{ borderColor: "var(--line)" }}>
                            Get in touch
                        </a>
                    </div>
                </div>

                <div className="reveal-up delay-2 relative mx-auto w-full max-w-[480px]">
                    <div className="absolute -left-10 top-12 h-24 w-24 rounded-full bg-[#f06449]/15 blur-2xl" />
                    <div className="relative aspect-[4/5] overflow-hidden rounded-[48%_48%_18%_18%] border p-3" style={{ borderColor: "var(--line)", background: "var(--surface)", animation: "float 7s ease-in-out infinite" }}>
                        <div className="relative h-full overflow-hidden rounded-[48%_48%_15%_15%]">
                            <Image src="/myphoto.jpg" alt="Ghulam Rabbani" fill className="object-cover object-[center_28%]" sizes="(max-width: 1024px) 90vw, 480px" priority />
                        </div>
                    </div>
                    <div className="absolute -right-3 top-10 grid h-20 w-20 place-items-center rounded-full bg-[#e9b44c] text-center text-[10px] font-bold uppercase leading-tight tracking-widest text-[#171816] sm:-right-8" style={{ animation: "orbit 18s linear infinite" }}>
                        <span style={{ animation: "orbit 18s linear infinite reverse" }}>Build · Ship · Learn · </span>
                    </div>
                    <div className="absolute -bottom-5 left-2 rounded-2xl border px-5 py-4 shadow-xl backdrop-blur-md sm:left-[-30px]" style={{ borderColor: "var(--line)", background: "color-mix(in srgb, var(--surface) 88%, transparent)" }}>
                        <div className="text-2xl font-bold">3.4+ yrs</div>
                        <div className="mt-1 text-xs" style={{ color: "var(--muted)" }}>Engineering experience</div>
                    </div>
                </div>
            </div>
            <div className="absolute bottom-0 left-0 h-px w-full" style={{ background: "var(--line)" }} />
        </section>
    );
}
