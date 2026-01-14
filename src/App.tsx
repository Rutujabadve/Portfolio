import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <section id="about" className="section-container">
          <div className="glass-panel p-10 relative overflow-hidden text-[var(--text-main)]">
            <h2 className="text-3xl font-bold mb-6">About <span className="gradient-text">Me</span></h2>
            <p className="text-lg text-[var(--text-muted)] mb-4">
              Hi, I’m Rutuja. I’m a Software Engineer passionate about building robust, scalable systems.
            </p>
            <p className="text-lg text-[var(--text-muted)] mb-4">
              My background is rooted in the rigorous environment of FinTech. At FIS Global, I engineered heavy-lifting backend
              systems and microservices handling millions in transactions, mastering the art of C++, Java, and distributed consistency.
            </p>
            <p className="text-lg text-[var(--text-muted)] mb-4">
              To take my skills to the next level, I pursued my Master’s in
              CS at the University at Buffalo with a specific focus on the Systems Track. I didn't just want to write code,
              I wanted to master the machinery behind it—studying Computer Architecture, Advanced Networking, and Database Internals. This "systems-first" mindset now drives my development philosophy.
            </p>
            <p className="text-lg text-[var(--text-muted)] mb-4">
              I expanded my horizons into the high-velocity startup world during my internship at Channel Core in California. There, I tackled the challenge of migrating prototype components into production-ready AWS
              architectures, ensuring scalability for the backend while crafting dynamic user interfaces using React and TypeScript. This experience gave me a holistic view of how robust infrastructure powers modern, responsive applications.
            </p>
            <p className="text-lg text-[var(--text-muted)] mb-4">
              Today, I am channeling that engineering discipline into the world of AI and Large Language Models. I am actively building projects that integrate Agentic AI into traditional software architectures, focusing on how we can make AI
              tools not just "smart," but scalable, reliable, and system-aware.
            </p>

            {/* Decorative element */}
            <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-secondary/5 rounded-full blur-3xl" />
          </div>
        </section>
        <Skills />
        <Experience />
        <Projects />
        <Education />
      </main>
      <Footer />
    </div>
  );
}

export default App;
