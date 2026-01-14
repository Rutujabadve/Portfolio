import { useState, useEffect } from 'react';
import { Github, Linkedin, Menu, X, Sun, Moon } from 'lucide-react';
import logo from '../assets/logo.png';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('');
    const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(theme === 'dark' ? 'light' : 'dark');
    };

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);

            // Active section detection
            const sections = ['about', 'skills', 'experience', 'projects'];
            const scrollPosition = window.scrollY + 100;

            const current = sections.find(section => {
                const element = document.getElementById(section);
                if (element) {
                    const { offsetTop, offsetHeight } = element;
                    return scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight;
                }
                return false;
            });

            if (current) setActiveSection(current);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'About', href: '#about' },
        { name: 'Skills', href: '#skills' },
        { name: 'Experience', href: '#experience' },
        { name: 'Projects', href: '#projects' },
    ];

    return (
        <nav className="fixed top-6 left-0 right-0 z-50 flex justify-center px-4">
            <div className={`transition-all duration-300 flex items-center justify-between glass-panel px-8 py-4 w-full max-w-7xl mx-auto border-primary/40 shadow-[0_4px_30px_rgba(183,148,244,0.1)] ${isScrolled ? 'bg-bg-darker/90 backdrop-blur-xl' : 'bg-transparent'
                }`}>
                <a href="#" className="flex items-center gap-2">
                    <img src={logo} alt="Logo" className="w-12 h-12 rounded-full border-2 border-primary/50 shadow-lg shadow-primary/20" />
                </a>

                {/* Desktop Links */}
                <div className="hidden md:flex items-center space-x-6">
                    <div className="flex items-center space-x-8">
                        {navLinks.map((link) => {
                            const isActive = activeSection === link.href.substring(1);
                            return (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className={`text-sm font-bold px-4 py-2 rounded-xl transition-all uppercase tracking-widest hover:shadow-lg hover:shadow-primary/10 
                                    ${isActive
                                            ? 'text-primary bg-primary/20 shadow-lg shadow-primary/10'
                                            : 'text-[var(--text-main)] hover:text-primary hover:bg-primary/10'}`}
                                >
                                    {link.name}
                                </a>
                            );
                        })}
                    </div>
                    <div className="flex items-center space-x-4 border-l border-white/10 pl-6 ml-2">
                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded-xl hover:bg-primary/10 text-[var(--text-muted)] hover:text-primary transition-all mr-2"
                            aria-label="Toggle Theme"
                        >
                            {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                        </button>
                        <a href="https://github.com/Rutujabadve" target="_blank" rel="noreferrer" className="text-[var(--text-muted)] hover:text-primary hover:scale-110 transition-all"><Github size={22} /></a>
                        <a href="https://linkedin.com/in/rutujabadve" target="_blank" rel="noreferrer" className="text-[var(--text-muted)] hover:text-primary hover:scale-110 transition-all"><Linkedin size={22} /></a>
                    </div>
                </div>

                {/* Mobile Toggle */}
                <div className="md:hidden flex items-center gap-4">
                    <button
                        onClick={toggleTheme}
                        className="p-2 rounded-xl hover:bg-primary/10 text-[var(--text-muted)] hover:text-primary transition-all"
                        aria-label="Toggle Theme"
                    >
                        {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                    </button>
                    <button className="text-[var(--text-muted)] hover:text-primary" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
                        {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden absolute top-20 left-4 right-4 glass-panel p-4 flex flex-col space-y-2 border border-white/10">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium px-4 py-3 rounded-lg hover:bg-primary/10 text-[var(--text-main)]"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            {link.name}
                        </a>
                    ))}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
