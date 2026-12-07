export default function Footer() {
    return (
        <footer className="border-t py-8" style={{ borderColor: "var(--line)" }}>
            <div className="content-width flex flex-col items-center justify-between gap-3 text-center text-xs sm:flex-row sm:text-left" style={{ color: "var(--muted)" }}>
                <p>&copy; {new Date().getFullYear()} Ghulam Rabbani</p>
                <p className="font-mono uppercase tracking-[0.12em]">Built with Next.js</p>
            </div>
        </footer>
    );
}