import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import HomePage from './pages/HomePage';
import ProjectsPage from './pages/ProjectsPage';
import AboutUsPage from './pages/AboutUsPage';
import TeamPage from './pages/TeamPage';
import AwardsPage from './pages/AwardsPage';
import NewsPage from './pages/NewsPage';
import NewsDetailPage from './pages/NewsDetailPage';
import SustainabilityPage from './pages/SustainabilityPage';
import DigitalFuturePage from './pages/DigitalFuturePage';
import DisciplinesPage from './pages/DisciplinesPage';
import InteriorDesignPage from './pages/InteriorDesignPage';
import UrbanDesignPage from './pages/UrbanDesignPage';
import ContactUsPage from './pages/ContactUsPage';
import ScrollToTop from './components/utils/ScrollToTop';
import { CursorProvider } from './context/CursorContext';

function App() {
  return (
    <Router>
      <CursorProvider>
        <div className="app">
          <ScrollToTop />
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/about-us" element={<AboutUsPage />} />
              <Route path="/team" element={<TeamPage />} />
              <Route path="/awards" element={<AwardsPage />} />
              <Route path="/news" element={<NewsPage />} />
              <Route path="/news/:id" element={<NewsDetailPage />} />
              <Route path="/sustainability" element={<SustainabilityPage />} />
              <Route path="/digital-future" element={<DigitalFuturePage />} />
              <Route path="/disciplines" element={<DisciplinesPage />} />
              <Route path="/disciplines/interior-design" element={<InteriorDesignPage />} />
              <Route path="/disciplines/urban-design" element={<UrbanDesignPage />} />
              <Route path="/contact-us" element={<ContactUsPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </CursorProvider>
    </Router>
  );
}

export default App;