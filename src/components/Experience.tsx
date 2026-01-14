import { motion } from 'framer-motion';

const Experience = () => {
    const experiences = [
        {
            company: "Channel Core",
            role: "Software Development Intern",
            location: "Irvine, California",
            period: "June 2025 – Aug 2025",
            points: [
                "Transitioned core application components from prototyping to production-ready AWS architecture.",
                "Migrated PostgreSQL to AWS RDS, backend to Elastic Beanstalk, and frontend to S3 for scalability.",
                "Developed a responsive React carousel feature for user profile pages integrating with REST APIs."
            ]
        },
        {
            company: "FIS Global",
            role: "Software Engineer - Financial Markets",
            location: "Pune, India",
            period: "Aug 2023 – July 2024",
            points: [
                "Developed 10+ client features in a securities finance platform using C++, Java, and SQL.",
                "Resolved 15+ critical production defects related to allocation synchronization and delivery validations.",
                "Conducted code reviews to enforce C++ coding standards and improve code quality and maintainability.",
                "Automated the upgrade of third-party libraries (zlib, cryptopp) using Python Jenkins scripts, boosting efficiency by 60%.",
                "Provided L2 developer-level support for 10+ complex production incidents."
            ]
        },
        {
            company: "FIS Global",
            role: "Information Technology Trainee",
            location: "Pune, India",
            period: "June 2022 – Aug 2023",
            points: [
                "Achieved 80% code coverage using ApexGoogleUnitTest (C++) and JUnit (Java).",
                "Managed Oracle pluggable databases, ensuring 99.9% uptime for the Apex product.",
                "Maintained Jenkins CI/CD pipelines with Git and Linux, supporting service deployments."
            ]
        }
    ];

    return (
        <section className="section-container" id="experience">
            <div className="mb-12">
                <h2 className="text-3xl font-bold mb-4">Professional <span className="gradient-text">Journey</span></h2>
                <div className="w-20 h-1 bg-primary rounded-full" />
            </div>

            <div className="relative border-l-2 border-[var(--glass-border)] ml-4 md:ml-0 md:pl-8 space-y-12">
                {experiences.map((exp, idx) => (
                    <motion.div
                        key={idx}
                        className="relative pl-8"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        viewport={{ once: true }}
                    >
                        {/* Dot */}
                        <div className="absolute -left-[41px] top-2 w-4 h-4 bg-primary rounded-full border-4 border-[var(--bg-dark)]" />

                        <div className="glass-panel p-8">
                            <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
                                <div className="text-[var(--text-main)]">
                                    <h3 className="text-xl font-bold text-primary">{exp.role}</h3>
                                    <p className="text-secondary font-medium">{exp.company}</p>
                                </div>
                                <div className="text-right mt-2 md:mt-0">
                                    <p className="text-sm font-bold text-[var(--text-muted)]">{exp.period}</p>
                                    <p className="text-xs text-[var(--text-muted)]">{exp.location}</p>
                                </div>
                            </div>
                            <ul className="space-y-2">
                                {exp.points.map((point, pIdx) => (
                                    <li key={pIdx} className="flex items-start text-sm text-[var(--text-muted)]">
                                        <span className="text-primary mr-2 mt-1">•</span>
                                        {point}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Experience;
