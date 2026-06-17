import "../styles/fonts.css";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-[#050a14] text-[#e8edf5] overflow-x-hidden">
      {/* Scrollbar styling */}
      <style>{`
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #050a14; }
        ::-webkit-scrollbar-thumb { background: #00d4ff30; border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: #00d4ff60; }
        html { scroll-behavior: smooth; }
      `}</style>

      <Navbar />
      <Hero />

      {/* Divider */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-[#00d4ff]/15 to-transparent" />
      </div>

      <About />

      <div className="max-w-7xl mx-auto px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-[#00d4ff]/15 to-transparent" />
      </div>

      <Skills />

      <div className="max-w-7xl mx-auto px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-[#00d4ff]/15 to-transparent" />
      </div>

      <Projects />

      <div className="max-w-7xl mx-auto px-6">
        <div className="h-px bg-gradient-to-r from-transparent via-[#00d4ff]/15 to-transparent" />
      </div>

      <Contact />

      <Footer />
    </div>
  );
}
