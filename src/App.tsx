import Navbar from "./components/Navbar";
import ScrollProgressBar from "./components/ScrollProgressBar";
import CursorGlow from "./components/CursorGlow";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Research from "./components/Research";
import Achievements from "./components/Achievements";
import Connect from "./components/Connect";
import Footer from "./components/Footer";
import AiAssistant from "./components/AiAssistant";

function App() {
  return (
    <div className="relative min-h-screen bg-ink">
      <CursorGlow />
      <ScrollProgressBar />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Research />
        <Achievements />
        <Connect />
      </main>
      <Footer />
      <AiAssistant />
    </div>
  );
}

export default App;
