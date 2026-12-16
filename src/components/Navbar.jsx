import { Link } from "react-router-dom"
import { useEffect, useState } from "react";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav className="fixed top-2 left-0 z-50 flex w-full justify-center px-4 transition-all duration-300">
            <div className={`relative flex w-full max-w-5xl items-center justify-between rounded-full px-4 py-2 shadow-lg transition-all duration-500 md:px-5 ${scrolled || menuOpen ? "bg-white text-gray-900" : "bg-white/90 text-gray-900 md:bg-transparent"}`}>
                <Link to="/" className="shrink-0 text-xl font-bold md:text-2xl" onClick={() => setMenuOpen(false)}>
                    <span className="text-primary">Lingua</span><span className="text-secondary">Learn</span>
                </Link>

                <div className="hidden items-center justify-center gap-6 lg:flex">
                    <Link to="/" className="hover:text-primary">Languages</Link>
                    <a href="#how-it-works" className="hover:text-primary">How It Works</a>
                    <a href="#pricing" className="hover:text-primary">Pricing</a>
                </div>

                <div className="hidden items-center gap-3 md:flex">
                    <Link to="/auth" className="rounded px-3 py-2 text-sm font-medium hover:text-primary">Login</Link>
                    <Link to="/auth?mode=signup" className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700">Sign Up</Link>
                </div>

                <button
                    type="button"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 md:hidden"
                    aria-label="Toggle navigation menu"
                    aria-expanded={menuOpen}
                    onClick={() => setMenuOpen((open) => !open)}
                >
                    <span className="relative block h-4 w-5">
                        <span className={`absolute left-0 top-1 h-0.5 w-5 bg-text transition-transform ${menuOpen ? "translate-y-1 rotate-45" : ""}`} />
                        <span className={`absolute bottom-1 left-0 h-0.5 w-5 bg-text transition-transform ${menuOpen ? "-translate-y-1 -rotate-45" : ""}`} />
                    </span>
                </button>

                {menuOpen && (
                    <div className="absolute left-0 right-0 top-[calc(100%+0.5rem)] rounded-lg border border-slate-200 bg-white p-3 shadow-xl md:hidden">
                        <div className="flex flex-col">
                            <Link to="/" className="rounded-md px-3 py-2.5 hover:bg-slate-50" onClick={() => setMenuOpen(false)}>Languages</Link>
                            <a href="#how-it-works" className="rounded-md px-3 py-2.5 hover:bg-slate-50" onClick={() => setMenuOpen(false)}>How It Works</a>
                            <a href="#pricing" className="rounded-md px-3 py-2.5 hover:bg-slate-50" onClick={() => setMenuOpen(false)}>Pricing</a>
                            <Link to="/auth?mode=signup" className="mt-2 rounded-md bg-primary px-3 py-2.5 text-center font-medium text-white" onClick={() => setMenuOpen(false)}>Login / Sign Up</Link>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    )
}