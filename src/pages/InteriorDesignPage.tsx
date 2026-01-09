import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useCursor } from '../context/CursorContext';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ThreeBackground from '../components/three/ThreeBackground';

// Register the ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    title: 'Lumina Workspace',
    year: '2023',
    image: '/images/interior/lumina-workspace.jpg',
    description: 'A flexible office environment designed to enhance collaboration and wellbeing through biophilic design principles.',
    link: '/projects/lumina-workspace'
  },
  {
    id: 2,
    title: 'Serene Boutique Hotel',
    year: '2022',
    image: '/images/interior/serene-hotel.jpg',
    description: 'Luxury hospitality interiors that balance comfort with sophisticated aesthetics for an unforgettable guest experience.',
    link: '/projects/serene-hotel'
  },
  {
    id: 3,
    title: 'Essence Restaurant',
    year: '2021',
    image: '/images/interior/essence-restaurant.jpg',
    description: 'A culinary destination where thoughtful material selection and lighting design create an immersive dining atmosphere.',
    link: '/projects/essence-restaurant'
  },
  {
    id: 4,
    title: 'Nova Penthouse',
    year: '2020',
    image: '/images/interior/nova-penthouse.jpg',
    description: 'A residential interior that seamlessly blends luxury finishes with smart home technology for modern living.',
    link: '/projects/nova-penthouse'
  }
];

const services = [
  {
    id: 1,
    title: 'Space Planning',
    description: 'We optimize spatial layouts to enhance functionality, flow, and user experience while maximizing available space.'
  },
  {
    id: 2,
    title: 'Material & Finish Selection',
    description: 'Our curated material palettes balance aesthetics, durability, and sustainability to create cohesive interior environments.'
  },
  {
    id: 3,
    title: 'Custom Furniture Design',
    description: 'We create bespoke furniture solutions tailored to your specific needs, enhancing the uniqueness of your space.'
  },
  {
    id: 4,
    title: 'Lighting Design',
    description: 'Strategic lighting plans that enhance spatial qualities, highlight architectural features, and create desired atmospheres.'
  }
];

const InteriorDesignPage: React.FC = () => {
  const { setCursorType } = useCursor();
  const headerRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);
    
    // Animate header
    gsap.fromTo(
      headerRef.current,
      { y: -50, opacity: 0 },
      { 
        y: 0, 
        opacity: 1, 
        duration: 1, 
        ease: 'power2.out',
        scrollTrigger: {
          trigger: headerRef.current,
          start: 'top 80%',
        }
      }
    );

    // Animate content section
    gsap.fromTo(
      contentRef.current,
      { y: 100, opacity: 0 },
      { 
        y: 0, 
        opacity: 1, 
        duration: 1, 
        ease: 'power2.out',
        scrollTrigger: {
          trigger: contentRef.current,
          start: 'top 80%',
        }
      }
    );

    // Animate projects
    const projectElements = projectsRef.current?.querySelectorAll('.project-card');
    if (projectElements) {
      gsap.fromTo(
        projectElements,
        { y: 50, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          stagger: 0.2, 
          duration: 0.8, 
          ease: 'power2.out',
          scrollTrigger: {
            trigger: projectsRef.current,
            start: 'top 75%',
          }
        }
      );
    }

    // Animate services
    const serviceElements = servicesRef.current?.querySelectorAll('.service-card');
    if (serviceElements) {
      gsap.fromTo(
        serviceElements,
        { y: 50, opacity: 0 },
        { 
          y: 0, 
          opacity: 1, 
          stagger: 0.2, 
          duration: 0.8, 
          ease: 'power2.out',
          scrollTrigger: {
            trigger: servicesRef.current,
            start: 'top 75%',
          }
        }
      );
    }
  }, []);

  return (
    <div 
      className="min-h-screen bg-base text-white"
      onMouseEnter={() => setCursorType('text')}
    >
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <ThreeBackground />
        <div className="absolute inset-0 bg-black bg-opacity-40 z-10"></div>
        <div 
          ref={headerRef}
          className="container mx-auto px-4 relative z-20 text-center"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 gradient-text">
            Interior Design Excellence
          </h1>
          <p 
            ref={subtitleRef} 
            className="text-xl md:text-2xl mb-12 max-w-3xl mx-auto"
            onMouseEnter={() => setCursorType('text')}
            onMouseLeave={() => setCursorType('default')}
          >
            Creating stunning interior spaces that balance aesthetics, functionality, and human experience.
          </p>
          <Link 
            to="/contact" 
            className="btn-primary text-lg py-3 px-8"
            onMouseEnter={() => setCursorType('hover')}
            onMouseLeave={() => setCursorType('default')}
          >
            Inquire About Our Services
          </Link>
        </div>
      </section>

      {/* Main Content */}
      <section 
        ref={contentRef}
        className="container mx-auto px-4 py-20"
      >
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 gradient-text">Our Design Philosophy</h2>
          <p className="text-lg mb-6">
            At Blubloom Interiors, we believe that interior design goes beyond aesthetics—it's about creating meaningful connections between people and spaces. Our interiors are thoughtfully crafted environments that enhance the way people live, work, and interact.
          </p>
          <p className="text-lg mb-6">
            We take a holistic approach to each project, considering how materials, light, color, and form come together to create cohesive and impactful spaces. Our designs are informed by research into human behavior, wellbeing, and sustainability, ensuring that they are not only beautiful but also functional and responsible.
          </p>
          <p className="text-lg">
            From hospitality and commercial spaces to residential interiors, our team brings creativity and technical expertise to every project. We work closely with clients to understand their vision and needs, translating them into designs that exceed expectations.
          </p>
        </div>
      </section>

      {/* Projects Section */}
      <section className="container mx-auto px-4 py-16">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center gradient-text">Featured Projects</h2>
        <div 
          ref={projectsRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {projects.map((project) => (
            <Link 
              key={project.id}
              to={project.link}
              className="project-card group relative overflow-hidden rounded-lg glass-card"
              onMouseEnter={() => setCursorType('hover')}
              onMouseLeave={() => setCursorType('default')}
            >
              <div className="aspect-video overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-2xl font-bold">{project.title}</h3>
                  <span className="text-sm opacity-70">{project.year}</span>
                </div>
                <p className="text-gray-300 mb-4">{project.description}</p>
                <div className="text-primary font-medium">View Project →</div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section className="container mx-auto px-4 py-16 mb-20">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center gradient-text">Our Services</h2>
        <div 
          ref={servicesRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto"
        >
          {services.map((service) => (
            <div 
              key={service.id}
              className="service-card glass-card p-8"
            >
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-gray-300">{service.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section className="container mx-auto px-4 py-16 text-center mb-20">
        <h2 className="text-3xl font-bold mb-6 gradient-text">Transform Your Space</h2>
        <p className="text-xl max-w-2xl mx-auto mb-8">
          Ready to create an interior that inspires? Our design team is eager to collaborate on your next project.
        </p>
        <Link 
          to="/contact" 
          className="btn-primary text-lg py-3 px-8"
          onMouseEnter={() => setCursorType('hover')}
          onMouseLeave={() => setCursorType('default')}
        >
          Get in Touch
        </Link>
      </section>
    </div>
  );
};

export default InteriorDesignPage; 