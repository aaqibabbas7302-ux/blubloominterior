import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useCursor } from '../context/CursorContext';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ThreeBackground from '../components/three/ThreeBackground';

// Register the ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const ArchitecturePage: React.FC = () => {
  const { setCursorType } = useCursor();
  const headerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);
  const approachRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  // Featured projects data
  const projects = [
    {
      id: 1,
      title: 'Nova Innovation Center',
      year: '2023',
      image: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      description: 'A cutting-edge research facility featuring flexible laboratories, collaborative spaces, and sustainable design elements',
      link: '/projects/nova-innovation'
    },
    {
      id: 2,
      title: 'Harmony Cultural Complex',
      year: '2022',
      image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      description: 'A multifunctional arts center with performance venues, exhibition spaces, and educational facilities integrated into the urban fabric',
      link: '/projects/harmony-complex'
    },
    {
      id: 3,
      title: 'Elevate Mixed-Use Tower',
      year: '2021',
      image: 'https://images.unsplash.com/photo-1483366774565-c783b9f70e2c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      description: 'A 40-story tower combining residential, commercial, and public spaces with a distinctive silhouette that responds to environmental conditions',
      link: '/projects/elevate-tower'
    }
  ];

  // Architecture services
  const services = [
    {
      title: 'New Construction',
      description: 'Innovative architectural solutions for new buildings across sectors including commercial, residential, institutional, cultural, and mixed-use developments'
    },
    {
      title: 'Adaptive Reuse',
      description: 'Thoughtful transformation of existing structures for new purposes, preserving heritage while meeting contemporary needs and sustainability goals'
    },
    {
      title: 'Parametric Design',
      description: 'Advanced computational design methods that optimize building performance, create complex geometries, and explore innovative forms and systems'
    },
    {
      title: 'Sustainable Architecture',
      description: 'Net-zero energy buildings, passive design strategies, and regenerative approaches that minimize environmental impact and enhance occupant wellbeing'
    }
  ];

  useEffect(() => {
    // Animation for header section
    if (headerRef.current) {
      gsap.fromTo(
        headerRef.current,
        { y: 100, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          duration: 1.2, 
          ease: 'power3.out',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 80%',
          }
        }
      );
    }

    // Animation for content section
    if (contentRef.current) {
      gsap.fromTo(
        contentRef.current.querySelectorAll('p, h2'),
        { y: 50, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          stagger: 0.2,
          duration: 0.8, 
          ease: 'power3.out',
          scrollTrigger: {
            trigger: contentRef.current,
            start: 'top 70%',
          }
        }
      );
    }

    // Animation for projects section
    if (projectsRef.current) {
      gsap.fromTo(
        projectsRef.current.querySelectorAll('.project-card'),
        { y: 80, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          stagger: 0.3,
          duration: 0.8, 
          ease: 'power3.out',
          scrollTrigger: {
            trigger: projectsRef.current,
            start: 'top 60%',
          }
        }
      );
    }

    // Animation for approach section
    if (approachRef.current) {
      gsap.fromTo(
        approachRef.current.querySelectorAll('.approach-card, h2'),
        { y: 60, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          stagger: 0.2,
          duration: 0.8, 
          ease: 'power3.out',
          scrollTrigger: {
            trigger: approachRef.current,
            start: 'top 70%',
          }
        }
      );
    }

    // Animation for services section
    if (servicesRef.current) {
      gsap.fromTo(
        servicesRef.current.querySelectorAll('.service-card'),
        { y: 60, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          stagger: 0.2,
          duration: 0.8, 
          ease: 'power3.out',
          scrollTrigger: {
            trigger: servicesRef.current,
            start: 'top 70%',
          }
        }
      );
    }

    // Animation for CTA section
    if (ctaRef.current) {
      gsap.fromTo(
        ctaRef.current,
        { y: 50, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          duration: 0.8, 
          ease: 'power3.out',
          scrollTrigger: {
            trigger: ctaRef.current,
            start: 'top 80%',
          }
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div className="architecture-page">
      {/* Hero section */}
      <section className="hero-section relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ThreeBackground />
          {/* Video background alternative */}
          {/* <video 
            className="absolute inset-0 w-full h-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            src="https://assets.blubloominteriors.com/videos/architecture-bg.mp4"
          /> */}
        </div>
        <div className="absolute inset-0 bg-black bg-opacity-50 z-10"></div>
        <div 
          ref={headerRef}
          className="container mx-auto px-4 relative z-20 text-center"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white gradient-text">
            Architecture
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto text-white mb-8">
            Creating spaces that inspire, function beautifully, and respond to human needs
          </p>
        </div>
      </section>

      {/* Content section */}
      <section className="py-20 bg-gray-50">
        <div 
          ref={contentRef}
          className="container mx-auto px-4"
        >
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-8">Our Architectural Vision</h2>
            <p className="text-lg mb-6">
              At Blubloom Interiors, architecture is more than building design—it's the art and science of shaping experiences through space. We create environments that respond intuitively to human needs while pushing the boundaries of what's possible through innovation, technology, and sustainable thinking.
            </p>
            <p className="text-lg mb-6">
              Our designs emerge from a deep understanding of context—cultural, environmental, social, and economic. We believe that truly successful architecture resonates with its surroundings while creating something distinctive and forward-looking. From concept to completion, we maintain a commitment to excellence in both big-picture thinking and meticulous detailing.
            </p>
            <p className="text-lg">
              With a collaborative approach that brings together diverse perspectives, we deliver architectural solutions that balance beauty, functionality, and responsibility. Our work spans scales and typologies, but always with the goal of enhancing life through thoughtful design.
            </p>
          </div>
        </div>
      </section>

      {/* Projects section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Featured Projects</h2>
          <div 
            ref={projectsRef}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {projects.map(project => (
              <div 
                key={project.id}
                className="project-card glass-card p-0 overflow-hidden group"
                onMouseEnter={() => setCursorType('project')}
                onMouseLeave={() => setCursorType('default')}
              >
                <Link to={project.link} className="block">
                  <div className="relative overflow-hidden" style={{ height: '300px' }}>
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-6 text-white">
                      <h3 className="text-xl font-bold mb-1">{project.title}</h3>
                      <p className="text-sm opacity-80">{project.year}</p>
                    </div>
                  </div>
                  <div className="p-6">
                    <p className="text-gray-700">{project.description}</p>
                    <p className="mt-4 text-indigo-600 font-medium group-hover:underline">View Project</p>
                  </div>
                </Link>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link 
              to="/projects?category=architecture" 
              className="btn-primary"
              onMouseEnter={() => setCursorType('button')}
              onMouseLeave={() => setCursorType('default')}
            >
              View All Architecture Projects
            </Link>
          </div>
        </div>
      </section>

      {/* Design Approach section */}
      <section className="py-20 bg-gray-900 text-white">
        <div 
          ref={approachRef}
          className="container mx-auto px-4"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Design Approach</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <div className="approach-card glass-card bg-opacity-20 p-8">
              <h3 className="text-xl font-bold mb-4">Human-Centered</h3>
              <p className="text-gray-300">
                We design spaces that respond to human needs, behaviors, and aspirations. By understanding how people experience architecture, we create environments that feel intuitive, comfortable, and uplifting—enhancing daily life through thoughtful spatial design.
              </p>
            </div>
            <div className="approach-card glass-card bg-opacity-20 p-8">
              <h3 className="text-xl font-bold mb-4">Context-Inspired</h3>
              <p className="text-gray-300">
                Our work grows from a deep understanding of site, culture, history, and environment. Each project responds uniquely to its specific context while advancing a contemporary architectural language that bridges past and future.
              </p>
            </div>
            <div className="approach-card glass-card bg-opacity-20 p-8">
              <h3 className="text-xl font-bold mb-4">Performance-Driven</h3>
              <p className="text-gray-300">
                We leverage advanced computational tools and environmental analysis to optimize building performance. From energy use to material efficiency, our designs are refined through iterative testing to achieve measurable outcomes and enhanced functionality.
              </p>
            </div>
            <div className="approach-card glass-card bg-opacity-20 p-8">
              <h3 className="text-xl font-bold mb-4">Craft-Focused</h3>
              <p className="text-gray-300">
                The quality of architecture lives in its details. We bring a commitment to craft at every scale, from overall form to material junctions. This attention to detail creates spaces with tactile richness, visual coherence, and enduring quality.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">Our Services</h2>
          <div 
            ref={servicesRef}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto"
          >
            {services.map((service, index) => (
              <div 
                key={index}
                className="service-card glass-card p-8"
              >
                <h3 className="text-xl font-bold mb-4">{service.title}</h3>
                <p className="text-gray-700">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA section */}
      <section className="py-20 bg-gray-50">
        <div 
          ref={ctaRef}
          className="container mx-auto px-4 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Let's Create Something Extraordinary</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Whether you're planning a new building, reimagining an existing space, or developing a complex architectural program, our team is ready to bring your vision to life.
          </p>
          <Link 
            to="/contact-us" 
            className="btn-primary"
            onMouseEnter={() => setCursorType('button')}
            onMouseLeave={() => setCursorType('default')}
          >
            Start a Conversation
          </Link>
        </div>
      </section>
    </div>
  );
};

export default ArchitecturePage; 