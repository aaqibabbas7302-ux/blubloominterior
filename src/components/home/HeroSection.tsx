import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { useCursor } from '../../context/CursorContext';
import gsap from 'gsap';
import ThreeBackground from '../three/ThreeBackground';

const HeroSection: React.FC = () => {
  const [videoLoaded, setVideoLoaded] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const { setCursorType } = useCursor();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      return /iPhone|iPad|iPod|Android/i.test(navigator.userAgent) || window.innerWidth < 768;
    };
    
    setIsMobile(checkMobile());
    
    const handleResize = () => {
      setIsMobile(checkMobile());
    };
    
    window.addEventListener('resize', handleResize);
    
    const video = videoRef.current;
    if (!video) return;

    // Use appropriate video based on device
    if (isMobile) {
      video.setAttribute('src', 'public/heromobile.mp4');
    } else {
      video.setAttribute('src', 'public/hero.jpg');
    }

    video.addEventListener('loadeddata', () => {
      setVideoLoaded(true);
    });

    // Fallback if video doesn't load in 3 seconds
    const timeout = setTimeout(() => {
      if (!videoLoaded) {
        setVideoLoaded(true);
      }
    }, 3000);

    return () => {
      clearTimeout(timeout);
      window.removeEventListener('resize', handleResize);
      video.removeEventListener('loadeddata', () => setVideoLoaded(true));
    };
  }, [isMobile]);

  useEffect(() => {
    if (videoLoaded && heroRef.current && titleRef.current && subtitleRef.current && ctaRef.current && overlayRef.current) {
      const tl = gsap.timeline();
      
      // Animate the overlay first
      tl.fromTo(
        overlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.8, ease: "power2.out" },
        0
      )
      .fromTo(
        titleRef.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.2, ease: "power3.out" },
        0.5
      )
      .fromTo(
        subtitleRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out" },
        0.8
      )
      .fromTo(
        ctaRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out" },
        1.1
      );
      
      // Create a subtle parallax effect on scroll
      window.addEventListener('scroll', () => {
        const scrollPosition = window.scrollY;
        if (videoRef.current) {
          videoRef.current.style.transform = `scale(${1 + scrollPosition * 0.0002}) translateY(${scrollPosition * 0.05}px)`;
        }
      });
    }
  }, [videoLoaded]);

  const scrollToProjects = () => {
    const projectsSection = document.getElementById('transition-section');
    projectsSection?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <div className="video-container">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className={`transition-opacity duration-1000 ${videoLoaded ? 'opacity-100' : 'opacity-0'}`}
        ></video>
        <div ref={overlayRef} className="video-overlay"></div>
      </div>

      {/* Three.js Background */}
      <ThreeBackground color="#0a1019" enablePostProcessing={false} />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6">
        <div className="max-w-5xl">
          <h1 ref={titleRef} className="mb-8 text-white">
            We design the<br />
            places where people<br />
            love to create.
          </h1>
          
          <p ref={subtitleRef} className="max-w-xl mb-16 text-xl md:text-2xl opacity-80 leading-relaxed">
            We're a global architecture firm with teams spanning multiple continents creating
            exceptional spaces that amplify human experiences.
          </p>
          
          <div ref={ctaRef} className="mt-8">
            <Link 
              to="/projects"
              className="button-primary"
              onMouseEnter={() => setCursorType('hover')}
              onMouseLeave={() => setCursorType('default')}
            >
              Explore Projects
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
        <button 
          onClick={scrollToProjects}
          className="text-white opacity-70 hover:opacity-100 transition-opacity"
          aria-label="Scroll down"
          onMouseEnter={() => setCursorType('hover')}
          onMouseLeave={() => setCursorType('default')}
        >
          <ChevronDown size={32} />
        </button>
      </div>
    </section>
  );
};

export default HeroSection;