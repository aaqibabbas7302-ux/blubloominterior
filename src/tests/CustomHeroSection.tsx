import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Sparkles, ArrowRight } from 'lucide-react';
import { useCursor } from '../context/CursorContext';
import gsap from 'gsap';
import ThreeBackground from '../components/three/ThreeBackground';

/**
 * Modified version of HeroSection with custom ThreeBackground color
 * This demonstrates how to modify the ThreeBackground color property
 */
const CustomHeroSection: React.FC = () => {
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
      video.setAttribute('src', 'https://download-video-ak.vimeocdn.com/v3-1/playback/bdb7b580-9f88-472b-8571-ede77bec1321/ad6413f2-f817cb66?__token__=st=1745593843~exp=1745608243~acl=%2Fv3-1%2Fplayback%2Fbdb7b580-9f88-472b-8571-ede77bec1321%2Fad6413f2-f817cb66%2A~hmac=60745fba81ec27da037132aff73875ce12bedd217ce6b4f6fa4d9c6a9b4b8f0c&r=dXMtd2VzdDE%3D');
    } else {
      video.setAttribute('src', 'https://download-video-ak.vimeocdn.com/v3-1/playback/1f1dd06a-54f8-4be5-b2af-a37e2371c961/07623964-99c2d92f?__token__=st=1745593834~exp=1745608234~acl=%2Fv3-1%2Fplayback%2F1f1dd06a-54f8-4be5-b2af-a37e2371c961%2F07623964-99c2d92f%2A~hmac=5689ce618715dbe5151abfccd78575c2c9777961f9caf6b173a10b81b438bf78&r=dXMtd2VzdDE%3D');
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

      {/* Custom ThreeBackground with different color */}
      <ThreeBackground color="#202030" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="inline-flex items-center mb-4 px-3 py-1 glass-effect">
          <Sparkles size={16} className="text-accent mr-2" />
          <span className="text-sm tracking-wider text-neutral-200">CUSTOM BACKGROUND</span>
        </div>
        
        <h1 ref={titleRef} className="mb-6 text-white">
          CUSTOM Blubloom Interiors
        </h1>
        
        <p ref={subtitleRef} className="max-w-xl mx-auto mb-12 text-xl md:text-2xl opacity-90">
          Modified version with custom ThreeBackground color (#202030)
        </p>
        
        <div ref={ctaRef} className="flex flex-col items-center space-y-8">
          <Link 
            to="/projects"
            className="button-primary group"
            onMouseEnter={() => setCursorType('hover')}
            onMouseLeave={() => setCursorType('default')}
          >
            Explore Projects
            <span className="absolute right-4 top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <ArrowRight size={16} />
            </span>
          </Link>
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
      
      {/* Tech decorative elements */}
      <div className="absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-neutral-900 to-transparent z-0"></div>
      <div className="absolute top-0 right-0 w-1/3 h-40 bg-gradient-to-bl from-primary/10 to-transparent z-0 opacity-20"></div>
      <div className="absolute bottom-40 left-0 w-1/4 h-40 bg-gradient-to-tr from-accent/10 to-transparent z-0 opacity-20"></div>
    </section>
  );
};

export default CustomHeroSection; 