import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import fpga from '../assets/fpga.png';
import knest from '../assets/knest.png';
import ratelimit from '../assets/ratelimit.png';
import socket from '../assets/socket.png';

interface Project {
    title: string;
    tech: string[];
    desc: string;
    links?: {
        github?: string;
        live?: string;
    };
    image?: string;
}

const Projects = () => {
    const projects: Project[] = [
        {
            title: "Distributed Scalable API Rate Limiter",
            tech: ["C++", "gRPC", "Redis", "Lua"],
            desc: "Built a distributed API rate limiter using Token Bucket Algorithm, benchmarked at 10,000+ RPS. Ensured strong consistency across scaled instances using Redis Lua scripts.",
            links: { github: "https://github.com/Rutujabadve/Distributed-Rate-Limiter", live: "https://github.com/Rutujabadve/Distributed-Rate-Limiter" },
            image: ratelimit
        },
        {
            title: "KnowledgeNest E-Learning",
            tech: ["Python Flask", "React", "PostgreSQL", "Docker", "AWS", "RabbitMQ"],
            desc: "Microservices-based platform with JWT auth, RabbitMQ async processing. Supporting 100+ concurrent users with 99.9% uptime on EC2.",
            links: { github: "https://github.com/Rutujabadve/KnowledgeNest", live: "http://100.26.196.47:3000/" },
            image: knest
        },
        {
            title: "Client Server Socket Application in C++",
            tech: ["C++", "TCP/IP"],
            desc: "Built a robust multi-client client-server application in C/C++ using TCP/IP socket programming and STL comtainers for efficient data handling.",
            image: socket
        },
        {
            title: "FPGA-Based 16-bit Processor",
            tech: ["Verilog", "FPGA"],
            desc: "Designed and implemented a 16-bit single-cycle processor in Verilog with components including ALU, control unit,instruction/data memory, register file, and program counter.",
            image: fpga
        }
    ];

    return (
        <section className="section-container" id="projects">
            <div className="mb-12 text-center">
                <h2 className="text-4xl font-bold mb-4">Featured <span className="gradient-text">Projects</span></h2>
                <p className="text-muted">Stuff I've built to solve real-world problems.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {projects.map((project, idx) => (
                    <motion.div
                        key={idx}
                        className="group glass-panel overflow-hidden"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.1 }}
                        viewport={{ once: true }}
                        whileHover={{ y: -5 }}
                    >
                        <div className="relative h-48 bg-[var(--bg-darker)] overflow-hidden flex items-center justify-center">
                            {project.image ? (
                                <img src={project.image} alt={project.title} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
                            ) : (
                                <div className="w-full h-full gradient-text font-bold text-center flex items-center justify-center opacity-20 text-4xl p-10">
                                    {project.title}
                                </div>
                            )}
                        </div>

                        <div className="p-8 text-[var(--text-main)]">
                            <div className="flex gap-2 mb-4">
                                {project.tech.map((t) => (
                                    <span key={t} className="text-xs font-bold text-secondary uppercase tracking-wider">{t}</span>
                                ))}
                            </div>
                            <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
                            <p className="text-sm text-[var(--text-muted)] mb-6">{project.desc}</p>

                            {project.links && (
                                <div className="flex space-x-4">
                                    {project.links.github && (
                                        <a href={project.links.github} target="_blank" rel="noreferrer" className="flex items-center text-sm font-bold hover:text-primary transition-colors">
                                            <Github size={18} className="mr-2" /> Code
                                        </a>
                                    )}
                                    {project.links.live && (
                                        <a href={project.links.live} target="_blank" rel="noreferrer" className="flex items-center text-sm font-bold hover:text-primary transition-colors">
                                            <ExternalLink size={18} className="mr-2" /> Live Demo
                                        </a>
                                    )}
                                </div>
                            )}
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
};

export default Projects;
