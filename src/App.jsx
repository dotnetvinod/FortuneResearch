import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Header from './components/Header';
import Footer from './components/Footer';
import SocialSidebar from './components/SocialSidebar';
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import DatabaseSolution from './pages/DatabaseSolution';
import ResearchSolution from './pages/ResearchSolution';
import CVFormatting from './pages/CVFormatting';
import Recruitment from './pages/Recruitment';
import DigitalMarketing from './pages/DigitalMarketing';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="app">
        <Header />
        <SocialSidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/database-solution" element={<DatabaseSolution />} />
            <Route path="/research-solution" element={<ResearchSolution />} />
            <Route path="/cv-formatting" element={<CVFormatting />} />
            <Route path="/recruitment" element={<Recruitment />} />
            <Route path="/digital-marketing" element={<DigitalMarketing />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
