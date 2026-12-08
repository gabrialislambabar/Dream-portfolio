import { useTheme } from './hooks/useTheme';
import SectionNav from './components/SectionNav/SectionNav';
import ThemeToggle from './components/ThemeToggle/ThemeToggle';
import Masthead from './components/Masthead/Masthead';
import About from './components/About/About';
import Education from './components/Education/Education';
import Projects from './components/Projects/Projects';
import TechStack from './components/TechStack/TechStack';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';

export default function App() {
  const { theme, toggle } = useTheme();

  return (
    <div id="top" className="page">
      <div className="page-background" aria-hidden="true" />

      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <SectionNav />

      <div className="theme-dock">
        <ThemeToggle theme={theme} onToggle={toggle} />
      </div>

      <main id="main" tabIndex={-1}>
        <Masthead />
        <About />
        <Education />
        <Projects />
        <TechStack />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
