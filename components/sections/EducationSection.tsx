import Reveal from "@/components/Reveal";

export default function EducationSection() {
    const education = [
        {
            degree: "B.Tech in Computer Science",
            institution: "Chouksey Engineering College",
            period: "2019-2023"
        },
        {
            degree: "Secondary School (PCM)",
            institution: "Railway School Bilaspur, Chhattisgarh",
            period: "2017-2019"
        },
        {
            degree: "Matriculation",
            institution: "Holy Nursery English Medium School",
            period: "2016-2017"
        }
    ];

    const certifications = [
        {
            title: "Full-stack Open Source Cohort",
            provider: "100xDevs",
            color: "from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20",
            borderColor: "border-blue-200 dark:border-blue-800",
            iconBg: "bg-blue-500",
            textColor: "text-blue-600 dark:text-blue-400"
        },
        {
            title: "Full-stack Development",
            provider: "Garudadezin",
            color: "from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20",
            borderColor: "border-green-200 dark:border-green-800",
            iconBg: "bg-green-500",
            textColor: "text-green-600 dark:text-green-400"
        }
    ];

    return (
        <section id="education" className="py-24 sm:py-32" style={{ background: "var(--surface)" }}>
            <div className="content-width">
                <Reveal>
                    <div className="eyebrow">04 / Background</div>
                    <h2 className="section-title">Education & learning.</h2>
                </Reveal>

                {/* Education */}
                <div className="mt-14 grid gap-10 lg:grid-cols-[180px_1fr]">
                    <h3 className="font-mono text-xs uppercase tracking-[0.18em]" style={{ color: "var(--accent)" }}>Education</h3>
                    <div>
                        {education.map((edu, index) => (
                            <Reveal key={index} delay={index * 100}>
                                <div className="flex flex-col justify-between border-t py-6 md:flex-row md:items-center" style={{ borderColor: "var(--line)" }}>
                                    <div>
                                        <h4 className="text-xl font-semibold">{edu.degree}</h4>
                                        <p className="mt-1 text-sm" style={{ color: "var(--muted)" }}>{edu.institution}</p>
                                    </div>
                                    <div className="mt-3 md:mt-0">
                                        <span className="font-mono text-xs" style={{ color: "var(--accent)" }}>{edu.period}</span>
                                    </div>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>

                {/* Certifications */}
                <div className="mt-16 grid gap-10 lg:grid-cols-[180px_1fr]">
                    <h3 className="font-mono text-xs uppercase tracking-[0.18em]" style={{ color: "var(--accent)" }}>Certifications</h3>
                    <div className="grid gap-px border sm:grid-cols-2" style={{ borderColor: "var(--line)", background: "var(--line)" }}>
                        {certifications.map((cert, index) => (
                            <Reveal key={index} delay={index * 120}>
                                <div className="h-full p-6" style={{ background: "var(--surface)" }}>
                                    <div className="flex items-center">
                                        <div className="mr-4 grid h-11 w-11 place-items-center rounded-full bg-[#f06449]">
                                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <h4 className="text-lg font-semibold">{cert.title}</h4>
                                            <p className="text-sm" style={{ color: "var(--muted)" }}>{cert.provider}</p>
                                        </div>
                                    </div>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}