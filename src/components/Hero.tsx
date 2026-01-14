import { motion } from 'framer-motion';
import heroAnime from '../assets/hero-anime.png';

const Hero = () => {
    return (
        <section className="section-container relative flex flex-col items-center justify-between md:flex-row !pt-48" id="home">
            <div className="md:w-1/2 z-10 text-center md:text-left">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6 tracking-wide">
                        Hello! <span className="text-[var(--text-main)]">I'm</span>
                    </h2>
                    <h1 className="text-6xl md:text-8xl font-bold mb-6 glow-text transition-all leading-none">
                        <span className="gradient-text">Rutuja Badve</span>
                    </h1>
                    <p className="text-lg md:text-xl text-[var(--text-muted)] max-w-lg mb-8 mx-auto md:mx-0">
                        Backend & Systems Engineer with 2+ years of experience constructing mission-critical financial software and distributed architectures. Currently bridging the gap between low-level
                        system design and Agentic AI, leveraging a Master’s specialization in Systems to build robust, scalable infrastructure for LLM workflows.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                        <a href="#projects" className="btn-primary text-center">View My Work</a>
                        <a href="#experience" className="px-8 py-3 border border-[var(--glass-border)] rounded-xl hover:bg-[var(--glass)] transition-all text-center text-[var(--text-main)]">Experience</a>
                    </div>
                </motion.div>
            </div>

            <div className="relative md:w-1/2 flex justify-center items-center mt-20 md:mt-0">
                <motion.div
                    className="relative z-10 w-full flex justify-center"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                >
                    {/* Main Anime Element - Scaled Up */}
                    <motion.div
                        animate={{
                            y: [0, -20, 0],
                        }}
                        transition={{
                            duration: 5,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        className="relative"
                    >
                        <img
                            src={heroAnime}
                            alt="Anime Coding"
                            className="w-50 h-50 md:w-[400px] md:h-[400px] object-contain rounded-2xl shadow-2xl border border-white/5"
                        />

                        {/* Decorative background glow behind the cat girl */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary/20 rounded-full blur-[100px] -z-10" />
                    </motion.div>
                </motion.div>

                {/* Larger Decorative Orbs */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-[120px] -z-20" />
            </div>
        </section>
    );
};

export default Hero;
