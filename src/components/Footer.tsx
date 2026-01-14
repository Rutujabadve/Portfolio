import { Github, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="section-container border-t border-[var(--glass-border)] !py-12 mt-20 text-[var(--text-main)]">
            <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left">
                <div>
                    <h2 className="text-2xl font-bold gradient-text mb-2">RB.</h2>
                    <p className="text-sm text-[var(--text-muted)]">Building mission-critical systems with speed and safety.</p>
                </div>

                <div className="mt-8 md:mt-0">
                    <div className="flex space-x-6 mb-4 justify-center md:justify-end">
                        <a href="https://github.com/Rutujabadve" className="text-[var(--text-muted)] hover:text-primary"><Github size={20} /></a>
                        <a href="https://linkedin.com/in/rutujabadve" className="text-[var(--text-muted)] hover:text-primary"><Linkedin size={20} /></a>
                        <a href="mailto:rutujabadve7@gmail.com" className="text-[var(--text-muted)] hover:text-primary"><Mail size={20} /></a>
                    </div>
                    <p className="text-xs text-[var(--text-muted)]">© 2026 Rutuja Badve. Built with React & TypeScript.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
