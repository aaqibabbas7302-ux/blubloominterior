import React, { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useInView } from 'react-intersection-observer';

gsap.registerPlugin(ScrollTrigger);

const TransitionSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  
  const { ref: inViewRef, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true
  });

  // Set refs for both gsap and inView using callback ref pattern
  const setRefs = (element: HTMLElement | null) => {
    // Update the ref manually
    if (sectionRef.current !== element) {
      // @ts-expect-error - we need to set this ref
      sectionRef.current = element;
    }
    
    // Pass to inViewRef
    inViewRef(element);
  };

  useEffect(() => {
    const section = sectionRef.current;
    const video = videoRef.current;
    const title = titleRef.current;
    
    if (!section || !video || !title) return;
    
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
      }
    });
    
    // Parallax effect on the video
    tl.fromTo(
      video,
      { scale: 1.2 },
      { scale: 1, ease: "none" },
      0
    );
    
    return () => {
      tl.kill();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  useEffect(() => {
    if (inView && titleRef.current) {
      gsap.fromTo(
        titleRef.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
      );
    }
  }, [inView]);

  return (
    <section 
      id="transition-section"
      ref={setRefs} 
      className="relative h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Video */}
      <div className="video-container">
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          className="opacity-70"
        >
          <source src="public/interior.mp4" type="video/mp4" />
        </video>
        <div className="video-overlay bg-opacity-50"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-6">
        <div className="max-w-4xl">
          <h2 
            ref={titleRef} 
            className="section-title"
          >
            Design that defines<br />
            experiences
          </h2>
        </div>
      </div>
    </section>
  );
};

export default TransitionSection;