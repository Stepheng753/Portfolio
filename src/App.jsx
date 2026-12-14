import { motion } from "framer-motion";
import Navbar from "./components/Navbar";
import ScrollExpandHero from "./components/ScrollExpandHero";
import ResumeCarousel from "./components/ResumeCarousel";
import CompanyCard from "./components/CompanyCard";
import TechStack from "./components/TechStack";
import PersonalSection from "./components/PersonalSection";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { SEO } from "./components/SEO";

import madisonlegalImg from "./assets/madisonlegal.png";
import crossroadsImg from "./assets/crossroads.png";
import lmsImg from "./assets/lms.webp";
import aiuImg from "./assets/aiu.webp";
import fablefestImg from "./assets/fablefest.webp";

function SectionHeading({ label, title }) {
    return (
        <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
        >
            <p className="text-xs font-mono uppercase tracking-[4px] text-primary mb-3">{label}</p>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground">{title}</h2>
        </motion.div>
    );
}

function App() {
    return (
        <div className="min-h-screen bg-background text-foreground">
            <SEO />
            <Navbar />

            {/* ===== HERO ===== */}
            <ScrollExpandHero
                mediaType="video"
                mediaSrc="/bgvideo.mp4"
                posterSrc="/your-name.webp"
                bgImageSrc="/your-name.webp"
                title="Stephen Giang"
                scrollToExpand="Welcome to my Portfolio"
                textBlend
            >
                {/* About section rendered as hero children (appears after scroll expansion) */}
                <div id="about" className="max-w-3xl mx-auto scroll-mt-20">
                    <SectionHeading label="About Me" title="What I Do" />
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <p className="text-lg md:text-xl leading-relaxed text-foreground font-light text-justify [text-align-last:center]">
                            Hello, I am an <strong className="font-medium text-primary">AI Engineer</strong>, and I love building things that make people's work
                            easier. Maybe you have a system that could be smarter, or a task you
                            are tired of doing by hand every week.
                            That is where I come in. I add AI to the tools you already rely on,
                            connecting language models to your data and workflows so they are
                            actually useful. I automate the repetitive steps, so your time goes
                            to the work that matters. When you need something new, I build it
                            quickly, with security in mind from the start.
                            Underneath, I care about the details: a clean architecture,
                            automated testing, and CI/CD pipelines that make every update
                            smooth. The result is software that feels simple to use, stays
                            reliable, and can grow right alongside you.
                        </p>
                    </motion.div>
                </div>
            </ScrollExpandHero>

            {/* ===== RESUME / EXPERIENCE ===== */}
            <section id="resume" className="py-20">
                <SectionHeading label="Experience" title="Where I've Worked" />
                <ResumeCarousel />
            </section>

            {/* ===== COMPANIES ===== */}
            <section id="companies" className="py-20 bg-muted/20">
                <SectionHeading label="Companies" title="What I've Built" />
                <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-8">
                    <CompanyCard
                        title="AIU"
                        excerpt="A real-time AI voice interviewer that records, transcribes and archives a person's knowledge and stories, building the foundation for a personalized AI model."
                        image={aiuImg}
                        link="https://aiu.stepheng753.com/"
                        tags={["AI", "Voice"]}
                    />
                    <CompanyCard
                        title="CrossRoads LMS"
                        excerpt="A self-paced learning platform with guided tracks in software engineering and personal finance, featuring short lessons, quizzes, exercises and progress tracking."
                        image={lmsImg}
                        link="https://lms.crossroadstutoring.com/"
                        tags={["Education", "React"]}
                    />
                    <CompanyCard
                        title="Crossroads Tutoring"
                        excerpt="A tutoring business I have run since 2018, mentoring tutors and teaching math, physics, computer science and chemistry, with automated invoicing and AI homework."
                        image={crossroadsImg}
                        link="https://www.crossroadstutoring.com/"
                        tags={["Education", "Automation"]}
                    />
                    <CompanyCard
                        title="FableFest"
                        excerpt="A chat-driven AI video studio that turns a story into images, animated shots and a finished cut, with an asset manager and a node-based canvas."
                        image={fablefestImg}
                        link="https://fablefest.stepheng753.com/"
                        tags={["AI", "Video"]}
                    />
                    <CompanyCard
                        title="MadisonLegal.ai"
                        excerpt="AI workflows for law firms that automate document processing, case research and client communications, with custom pipelines and intelligent document analysis."
                        image={madisonlegalImg}
                        link="https://madisonlegal.ai/"
                        tags={["AI", "Legal Tech"]}
                    />
                </div>
            </section>

            {/* ===== TECH STACK / SKILLS ===== */}
            <section id="skills" className="py-20">
                <SectionHeading label="Skills" title="Tech Stack" />
                <TechStack />
            </section>

            {/* ===== PERSONAL ===== */}
            <section id="personal" className="py-20 bg-muted/20">
                <SectionHeading label="Personal" title="Beyond the Code" />
                <div className="px-6">
                    <PersonalSection />
                </div>
            </section>

            {/* ===== CONTACT ===== */}
            <section id="contact" className="py-20">
                <SectionHeading label="Contact" title="Get In Touch" />
                <div className="px-6">
                    <Contact />
                </div>
            </section>

            {/* ===== FOOTER ===== */}
            <Footer />
        </div>
    );
}

export default App;
