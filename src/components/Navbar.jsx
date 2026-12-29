import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import DevButton, { DEV_URL } from "./DevButton";
const profilePic = "/profile_pic.jpg";

const navItems = [
    { id: "about", label: "About" },
    { id: "resume", label: "Experience" },
    { id: "companies", label: "Companies" },
    { id: "skills", label: "Skills" },
    { id: "personal", label: "Personal" },
    { id: "contact", label: "Contact" },
];

const MotionDiv = motion.div;
const MotionSpan = motion.span;

export default function Navbar() {
    // Mocked on in the local dev server, which whoami rejects; always false in the production build
    const [isDev, setIsDev] = useState(import.meta.env.DEV);
    const [activeId, setActiveId] = useState(null);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 50);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Show the Dev link only when logged in on the dev site. This just hides the link;
    // the dev server does the actual protecting.
    useEffect(() => {
        fetch(`${DEV_URL}api/whoami`, { credentials: "include" })
            .then((res) => res.json())
            .then((data) => setIsDev(data.authenticated === true))
            .catch(() => {});
    }, []);

    const scrollToSection = (id) => {
        setIsMobileMenuOpen(false);
        setActiveId(id);

        const el = document.getElementById(id);
        if (!el) return;

        const tryScroll = () => {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
        };

        // If the hero is already expanded, just scroll directly
        if (window.scrollY > 5) {
            tryScroll();
            return;
        }

        // Force the hero to instantly expand via custom event
        window.dispatchEvent(new CustomEvent("forceExpandHero"));

        // Wait for React to re-render the expanded content, then scroll
        requestAnimationFrame(() => {
            setTimeout(tryScroll, 100);
        });
    };

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
                isScrolled ? "bg-background/80 backdrop-blur-md shadow-sm border-b border-border" : "bg-transparent"
            }`}
        >
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                <a
                    href="#"
                    onClick={() => setActiveId(null)}
                    className="group relative flex items-center gap-2 font-serif text-xl font-bold tracking-tight"
                    style={{
                        color: isScrolled ? "var(--color-foreground)" : "#ffffff",
                        textShadow: isScrolled ? "none" : "0 1px 4px rgba(0,0,0,0.7)",
                    }}
                >
                    <img
                        src={profilePic}
                        alt="Stephen Giang"
                        className="w-8 h-10 rounded-md object-cover border border-white/40 shadow-sm"
                    />
                    SG
                    {/* Enlarged hover popup */}
                    <div className="pointer-events-none absolute left-0 top-full mt-4 w-48 origin-top-left opacity-0 scale-75 group-hover:opacity-100 group-hover:scale-100 group-hover:pointer-events-auto transition-all duration-300 ease-in-out z-50">
                        <div className="rounded-xl overflow-hidden shadow-2xl border border-border bg-background/95 backdrop-blur-md p-1">
                            <img
                                src={profilePic}
                                alt="Stephen Giang"
                                className="w-full h-auto rounded-lg"
                                style={{ aspectRatio: "3/4" }}
                            />
                        </div>
                    </div>
                </a>

                <MotionDiv layoutRoot className="hidden md:flex items-center gap-8">
                    {navItems.map((item) => (
                        <button
                            key={item.id}
                            onClick={() => scrollToSection(item.id)}
                            className="relative text-sm font-medium tracking-wide uppercase cursor-pointer border-b-2 border-transparent hover:border-current py-1 transition-colors"
                            style={{
                                color: isScrolled ? "var(--color-muted-foreground)" : "#ffffff",
                                textShadow: isScrolled ? "none" : "0 1px 4px rgba(0,0,0,0.7)",
                            }}
                        >
                            {item.label}
                            {activeId === item.id && (
                                <MotionSpan
                                    layoutId="nav-underline"
                                    className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-current"
                                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                                />
                            )}
                        </button>
                    ))}
                    {isDev && (
                        <DevButton
                            style={{
                                color: isScrolled ? "var(--color-muted-foreground)" : "#ffffff",
                                textShadow: isScrolled ? "none" : "0 1px 4px rgba(0,0,0,0.7)",
                            }}
                        />
                    )}
                </MotionDiv>

                <button
                    className="md:hidden cursor-pointer"
                    style={{
                        color: isScrolled ? "var(--color-foreground)" : "#ffffff",
                        textShadow: isScrolled ? "none" : "0 1px 4px rgba(0,0,0,0.7)",
                    }}
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {isMobileMenuOpen && (
                <div className="md:hidden bg-background/95 backdrop-blur-md border-t border-border">
                    <div className="px-6 py-4 flex flex-col gap-4">
                        {navItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => scrollToSection(item.id)}
                                className={`self-start text-sm font-medium text-muted-foreground tracking-wide uppercase cursor-pointer border-b-2 hover:border-current py-1 transition-colors ${
                                    activeId === item.id ? "border-current" : "border-transparent"
                                }`}
                            >
                                {item.label}
                            </button>
                        ))}
                        {isDev && (
                            <a
                                href={DEV_URL}
                                className="self-start text-sm font-medium text-muted-foreground tracking-wide uppercase border-b-2 border-transparent hover:border-current py-1 transition-colors"
                            >
                                Dev
                            </a>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
}
