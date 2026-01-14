import { motion } from 'framer-motion';

const Education = () => {
    const education = [
        {
            school: "University at Buffalo - SUNY",
            degree: "Master’s in Computer Science",
            specialization: "Specialization in Systems",
            period: "Aug 2024 – Dec 2025",
            courses: [
                "Algorithms Anal & Design 1",
                "Computer Security",
                "Machine Learning",
                "Data Intensive Computing",
                "Operating Systems",
                "Modern Network Concepts",
                "Computer Architecture",
                "Database Systems",
                "Technological Entrepreneurship"
            ]
        },
        {
            school: "P.E.S Modern College of Engineering, India",
            degree: "Bachelor of Engineering in Computer Engineering",
            period: "Aug 2019 – May 2022",
            courses: [
                "Algorithms Anal & Design ",
                "Machine Learning",
                "Data Science",
                "Operating Systems",
                "Computer Networks",
                "Object Oriented Programming",
                "Database Systems",
                "Soft Skills",
                "Hardware Lab"
            ],
            gpa: "9.16/10 GPA"
        }
    ];

    return (
        <section className="section-container py-24" id="education">
            {/* Section Header */}
            <div className="mb-16">
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                    Academic <span className="gradient-text">Background</span>
                </h2>
                <div className="w-20 h-1 bg-primary rounded-full" />
            </div>

            {/* Education Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                {education.map((edu, idx) => (
                    <motion.div
                        key={idx}
                        className="glass-panel p-10 md:p-12 flex flex-col justify-between"
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4 }}
                        viewport={{ once: true }}
                    >
                        <div>
                            <p className="text-sm font-bold text-secondary uppercase tracking-widest mb-3">
                                {edu.period}
                            </p>

                            <h3 className="text-2xl font-bold mb-3">
                                {edu.school}
                            </h3>

                            <p className="text-lg text-primary font-medium mb-2">
                                {edu.degree}
                            </p>

                            {edu.specialization && (
                                <p className="text-[var(--text-muted)] italic mt-2 mb-4">
                                    {edu.specialization}
                                </p>
                            )}

                            {edu.courses && (
                                <div className="mt-8 flex flex-wrap gap-3 mb-6">
                                    {edu.courses.map((course, i) => (
                                        <span
                                            key={i}
                                            className="text-[11px] px-4 py-2 rounded-lg
                                                       bg-[var(--glass)] border border-[var(--glass-border)]
                                                       text-[var(--text-main)] font-semibold tracking-wide
                                                       hover:bg-primary/10 transition-colors"
                                        >
                                            {course}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>

                        {edu.gpa && (
                            <div className="mt-8 pt-8 border-t border-white/10">
                                <p className="text-sm font-bold text-[var(--text-muted)]">
                                    Result:{' '}
                                    <span className="text-[var(--text-main)]">
                                        {edu.gpa}
                                    </span>
                                </p>
                            </div>
                        )}
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Education;




