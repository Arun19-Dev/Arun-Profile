import React from 'react';
import './App.css';
import { ThemeProvider } from './context/ThemeContext';
import Sidebar from './components/sidebar/Sidebar';
import Home from './components/home/Home';
import About from './components/about/About';
import Service from './components/Service/Service';
import Skills from './components/skills/Skills';
import Resume from './components/resume/Resume';
import Portfolio from './components/Portfolio/Portfolio';
import Pricing from './components/pricing/Pricing';
import Testimonial from './components/testimonial/Testimonial';
import Blog from './components/blog/Blog';
import Contact from './components/contact/Contact';
import Footer from './components/footer/Footer';
import ThemeToggle from './components/ThemeToggle/ThemeToggle';
import ScrollProgress from './components/ScrollProgress/ScrollProgress';
import LoadingScreen from './components/LoadingScreen/LoadingScreen';
import Squares from './components/background/Squares';
import TextCursor from './components/cursor/Textcursour';
import ClickSpark from './components/cursor/ClickSpark';

function App() {
  return (
    <ThemeProvider>
      <LoadingScreen />
      <ScrollProgress />
      <ThemeToggle />

      <ClickSpark
        sparkColor='red'
        sparkSize={10}
        sparkRadius={15}
        sparkCount={10}
        duration={600}
        className="bg-dark"
        style={{ position: 'relative', zIndex: 9999 }}
      >
        <Sidebar />

        <main className="main">
          <Home />
          <About />
          <Service />
          <Skills />
          <Resume />
          <Portfolio />
          {/* <Pricing/> */}
          {/* <Testimonial/> */}
          {/* <Blog/> */}
          <Contact />
        </main>

        <Footer />
      </ClickSpark>
    </ThemeProvider>
  )
}

export default App
