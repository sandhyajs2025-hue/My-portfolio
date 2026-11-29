import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/about'
import Journey from './components/journey'
import Projects from './components/projects'
import Skills from './components/Skills'
import Experience from './components/experience'
import Education from './components/Education'
import Contact from './components/contact';
import Achievements from './components/Achievements';

export default function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Journey />
        <Experience />
        <Projects />
        <Achievements />
        <Skills />
        <Education />
      </main>

      <Contact />
    </>
  )
}