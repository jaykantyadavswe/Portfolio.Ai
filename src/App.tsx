import './App.css'
import About from './components/home/About';
import Contact from './components/home/Contact';
import Hero from './components/home/Hero';
import Skills from './components/home/Skills';
import Footer from './components/layout/Footer';
import Navbar from './components/layout/Navbar';
import Projects from './components/projects/Projects';
import Services from './components/services/Services';


function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Services />
        <Projects/>
        <About/>
        <Skills/>
        <Contact/>
      </main>
      <Footer/>
    </>
  );
}

export default App;