import React from 'react';
import HeroSection from '../components/home/HeroSection';
import TransitionSection from '../components/home/TransitionSection';
import ProjectsPreview from '../components/home/ProjectsPreview';
import AboutPreview from '../components/home/AboutPreview';

const HomePage: React.FC = () => {
  return (
    <>
      <HeroSection />
      <TransitionSection />
      <ProjectsPreview />
      <AboutPreview />
    </>
  );
};

export default HomePage;