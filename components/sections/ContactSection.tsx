import Reveal from "@/components/Reveal";

export default function ContactSection() {
    const contactMethods = [
        {
            title: "Email",
            value: "ghulamrabbani883@gmail.com",
            href: "mailto:ghulamrabbani883@gmail.com",
            bgColor: "bg-blue-100 dark:bg-blue-900",
            textColor: "text-blue-600 dark:text-blue-400",
            icon: (
                <svg className="w-8 h-8 text-blue-600 dark:text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
            )
        },
        {
            title: "WhatsApp",
            value: "+91 8349256007",
            href: "https://wa.me/918349256007",
            bgColor: "bg-green-100 dark:bg-green-900",
            textColor: "text-green-600 dark:text-green-400",
            target: "_blank",
            icon: (
                <svg className="w-8 h-8 text-green-600 dark:text-green-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.787" />
                </svg>
            )
        },
        {
            title: "LinkedIn",
            value: "/in/ghulamrabbani883",
            href: "https://www.linkedin.com/in/ghulamrabbani883/",
            bgColor: "bg-blue-100 dark:bg-blue-900",
            textColor: "text-blue-600 dark:text-blue-400",
            target: "_blank",
            icon: (
                <svg className="w-8 h-8 text-blue-600 dark:text-blue-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
            )
        },
        {
            title: "GitHub",
            value: "/ghulamrabbani883",
            href: "https://github.com/ghulamrabbani883",
            bgColor: "bg-gray-100 dark:bg-gray-700",
            textColor: "text-gray-600 dark:text-gray-400",
            target: "_blank",
            icon: (
                <svg className="w-8 h-8 text-gray-600 dark:text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
            )
        }
    ];

    const ctaButtons = [
        {
            text: "Send Email",
            href: "mailto:ghulamrabbani883@gmail.com",
            primary: true,
            bgColor: "bg-blue-600 hover:bg-blue-700",
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
            )
        },
        {
            text: "WhatsApp",
            href: "https://wa.me/918349256007",
            target: "_blank",
            bgColor: "bg-green-600 hover:bg-green-700",
            icon: (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.787" />
                </svg>
            )
        },
        {
            text: "LinkedIn",
            href: "https://www.linkedin.com/in/ghulamrabbani883/",
            target: "_blank",
            secondary: true,
            bgColor: "border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white",
            icon: (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
            )
        }
    ];

    return (
        <section id="contact" className="py-24 sm:py-32">
            <div className="content-width">
                <Reveal>
                <div className="rounded-[36px] px-6 py-14 text-center sm:px-12 sm:py-20" style={{ background: "var(--foreground)", color: "var(--background)" }}>
                    <div className="mx-auto inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold" style={{ borderColor: "color-mix(in srgb, var(--background) 20%, transparent)" }}>
                        <span className="h-2 w-2 rounded-full bg-[#69bd72]" />
                        Available for opportunities
                    </div>
                    <h2 className="mx-auto mt-7 max-w-[850px] text-[clamp(44px,7vw,82px)] font-[650] leading-[0.95] tracking-[-0.06em]">
                        Have a project?<br /><span className="text-[#f06449] italic">Let&apos;s talk.</span>
                    </h2>
                    <p className="mx-auto mt-6 max-w-[560px] text-sm opacity-65 sm:text-base">
                        I&apos;m always interested in new opportunities and exciting projects.
                    </p>

                {/* Contact Cards */}
                <div className="mt-10 grid gap-px overflow-hidden rounded-2xl border text-left sm:grid-cols-2 lg:grid-cols-4" style={{ borderColor: "color-mix(in srgb, var(--background) 15%, transparent)", background: "color-mix(in srgb, var(--background) 15%, transparent)" }}>
                    {contactMethods.map((method, index) => (
                        <div key={index} className="p-5 transition-colors hover:bg-white/5" style={{ background: "var(--foreground)" }}>
                            <div className="mb-4 grid h-10 w-10 place-items-center rounded-full" style={{ background: "color-mix(in srgb, var(--background) 10%, transparent)" }}>
                                {method.icon}
                            </div>
                            <h3 className="mb-1 text-sm font-semibold">{method.title}</h3>
                            <a
                                href={method.href}
                                target={method.target}
                                rel={method.target ? "noopener noreferrer" : undefined}
                                className="text-xs opacity-65 hover:opacity-100"
                            >
                                {method.value}
                            </a>
                        </div>
                    ))}
                </div>

                {/* CTA Buttons */}
                <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                    {ctaButtons.map((button, index) => (
                        <a
                            key={index}
                            href={button.href}
                            target={button.target}
                            rel={button.target ? "noopener noreferrer" : undefined}
                            className={`${button.primary || !button.secondary ? 'text-white' : ''} ${button.bgColor} rounded-full px-6 py-3 text-sm font-semibold transition-transform hover:-translate-y-1 inline-flex items-center justify-center gap-2`}
                        >
                            {button.icon}
                            {button.text}
                        </a>
                    ))}
                </div>
                </div>
                </Reveal>
            </div>
        </section>
    );
}