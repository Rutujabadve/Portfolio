import { motion } from 'framer-motion';

const Skills = () => {
    const skillCategories = [
        {
            title: "Languages",
            skills: ["Python", "C++", "Java", "SQL", "JavaScript", "TypeScript"]
        },
        {
            title: "Databases",
            skills: ["Oracle 21c", "MySQL", "PostgreSQL", "MongoDB", "AWS RDS", "Redis"]
        },
        {
            title: "Tools & Frameworks",
            skills: ["REST APIs", "FastAPI", "Flask", "React", "Docker", "Pandas", "LLMs", "NumPy", "Git", "Linux"]
        },
        {
            title: "Core Competencies",
            skills: ["System Design", "Microservices", "Distributed Systems", "API Design", "OOD", "Data Structures", "Multi-threading", "Async Processing"]
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1
        }
    };

    return (
        <section className="section-container" id="skills">
            <div className="mb-12">
                <h2 className="text-3xl font-bold mb-4">Technical <span className="gradient-text">Expertise</span></h2>
                <div className="w-20 h-1 bg-primary rounded-full" />
            </div>

            <motion.div
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
            >
                {skillCategories.map((cat, idx) => (
                    <motion.div key={idx} className="glass-panel p-6" variants={itemVariants}>
                        <h3 className="text-primary font-bold mb-4">{cat.title}</h3>
                        <div className="flex flex-wrap gap-2">
                            {cat.skills.map((skill, sIdx) => (
                                <span key={sIdx} className="px-3 py-1 bg-[var(--glass)] border border-[var(--glass-border)] rounded-full text-xs text-[var(--text-main)] hover:border-primary/5 transition-colors">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
};

export default Skills;
