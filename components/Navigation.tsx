"use client";

import Link from "next/link";
import { useTheme } from '@/contexts/ThemeContext';

export default function Navigation() {
    const { isDark, toggleTheme } = useTheme();

    return (
        <nav className="fixed top-0 z-50 w-full px-4 pt-4 sm:px-6">
            <div className="mx-auto flex max-w-[1180px] items-center justify-between rounded-full border px-4 py-3 shadow-[0_8px_30px_rgba(20,20,20,.06)] backdrop-blur-xl"
                style={{ background: "color-mix(in srgb, var(--background) 86%, transparent)", borderColor: "var(--line)" }}>
                <Link href="/#home" className="flex items-center gap-3 text-sm font-bold" style={{ color: "var(--foreground)" }}>
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-[#f06449] text-[11px] text-white">GR</span>
                    <span className="hidden sm:inline">Ghulam Rabbani</span>
                </Link>
                <div className="hidden items-center gap-6 lg:flex">
                    <Link href="/#about" className="nav-link">About</Link>
                    <Link href="/#technologies" className="nav-link">Expertise</Link>
                    <Link href="/#projects" className="nav-link">Work</Link>
                    <Link href="/#education" className="nav-link">Education</Link>
                    <Link href="/#contact" className="nav-link">Contact</Link>
                </div>
                <button
                    onClick={toggleTheme}
                    className="grid h-9 w-9 place-items-center rounded-full border transition-transform hover:rotate-12"
                    style={{ borderColor: "var(--line)", color: "var(--foreground)" }}
                    aria-label="Toggle theme"
                >
                            {isDark ? (
                                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></svg>
                            ) : (
                                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="1.8" d="M20.4 15.2A8.5 8.5 0 0 1 8.8 3.6 8.5 8.5 0 1 0 20.4 15.2Z" /></svg>
                            )}
                </button>
            </div>
            <style jsx>{`
                .nav-link { color: var(--muted); font-size: 13px; transition: color .2s; }
                .nav-link:hover { color: var(--foreground); }
            `}</style>
        </nav>
    );
}