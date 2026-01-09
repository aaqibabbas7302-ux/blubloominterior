import React, { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCursor } from '../../context/CursorContext';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const AboutPreview: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const { setCursorType } = useCursor();

  useEffect(() => {
    const section = sectionRef.current;
    const text = textRef.current;
    const image = imageRef.current;
    
    if (!section || !text || !image) return;
    
    // Parallax effect on the image
    gsap.fromTo(
      image,
      { y: 0 },
      {
        y: -50,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      }
    );
    
    // Animate text content on scroll
    gsap.fromTo(
      text.children,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.2,
        scrollTrigger: {
          trigger: text,
          start: "top 70%",
          toggleActions: "play none none reverse"
        },
        ease: "power3.out"
      }
    );
    
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} className="section bg-neutral-100 overflow-hidden">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div ref={textRef} className="order-2 lg:order-1">
            <span className="block text-sm text-neutral-500 uppercase tracking-wider mb-4">Our Studio</span>
            <h2 className="text-3xl md:text-4xl font-serif mb-8">Crafting environments that inspire</h2>
            <p className="text-lg text-neutral-700 mb-6">
              Blubloom Interiors is an award-winning architecture and interior design practice founded on the belief that design has the power to transform people's lives. Our approach combines innovative thinking with technical excellence, creating spaces that are both beautiful and functional.
            </p>
            <p className="text-lg text-neutral-700 mb-10">
              With a diverse portfolio spanning residential, commercial, and cultural projects, our team brings a wealth of experience and a fresh perspective to every challenge.
            </p>
            <Link 
              to="/about-us" 
              className="inline-flex items-center text-primary hover:opacity-80 transition-opacity"
              onMouseEnter={() => setCursorType('hover')}
              onMouseLeave={() => setCursorType('default')}
            >
              <span className="mr-2 text-lg">Learn More About Us</span>
              <ArrowRight size={20} />
            </Link>
          </div>
          
          <div ref={imageRef} className="order-1 lg:order-2">
            <div className="relative">
              <img 
                src="https://images.pexels.com/photos/1170412/pexels-photo-1170412.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260" 
                alt="Blubloom Interiors team" 
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute bottom-0 right-0 transform translate-y-1/4 translate-x-1/4 -z-10 bg-primary w-64 h-64"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPreview;