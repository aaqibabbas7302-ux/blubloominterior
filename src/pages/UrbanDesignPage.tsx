import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useCursor } from '../context/CursorContext';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ThreeBackground from '../components/three/ThreeBackground';

// Register the ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

const UrbanDesignPage: React.FC = () => {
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
      title: 'Civic Quarter Redevelopment',
      year: '2023',
      image: 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      description: 'A comprehensive urban regeneration project that transformed a neglected district into a vibrant mixed-use neighborhood',
      link: '/projects/civic-quarter'
    },
    {
      id: 2,
      title: 'Riverside Cultural District',
      year: '2022',
      image: 'https://images.unsplash.com/photo-1518994603110-1912b3272afd?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      description: 'A waterfront development that connects cultural institutions, public spaces, and commercial areas into a cohesive urban experience',
      link: '/projects/riverside-district'
    },
    {
      id: 3,
      title: 'Transit-Oriented Community',
      year: '2021',
      image: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80',
      description: 'A sustainable neighborhood designed around public transit hubs to reduce car dependency and enhance community connectivity',
      link: '/projects/transit-community'
    }
  ];

  // Urban design services
  const services = [
    {
      title: 'Master Planning',
      description: 'Comprehensive frameworks that guide the development of cities, districts, and neighborhoods with a focus on connectivity, sustainability, and quality of life'
    },
    {
      title: 'Public Space Design',
      description: 'Creating vibrant plazas, parks, and streetscapes that foster social interaction, cultural expression, and environmental benefits'
    },
    {
      title: 'Urban Regeneration',
      description: 'Revitalizing underutilized or deteriorated urban areas through thoughtful interventions that respect heritage while introducing new vitality'
    },
    {
      title: 'Transit-Oriented Development',
      description: 'Planning communities around transit nodes to create walkable, mixed-use environments that reduce carbon footprints and enhance urban mobility'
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
    <div className="urban-design-page">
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
            src="https://assets.blubloominteriors.com/videos/urban-design-bg.mp4"
          /> */}
        </div>
        <div className="absolute inset-0 bg-black bg-opacity-50 z-10"></div>
        <div 
          ref={headerRef}
          className="container mx-auto px-4 relative z-20 text-center"
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white gradient-text">
            Urban Design
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto text-white mb-8">
            Creating dynamic, sustainable cities that enhance human experience and connection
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
            <h2 className="text-3xl md:text-4xl font-bold mb-8">Shaping Cities for People</h2>
            <p className="text-lg mb-6">
              At Blubloom Interiors, our Urban Design practice creates sustainable, vibrant urban spaces that put people at the center. We believe that great cities are built through thoughtful planning that balances environmental responsibility, social equity, economic vitality, and cultural richness.
            </p>
            <p className="text-lg mb-6">
              Our approach integrates architecture, landscape design, and strategic planning to address the complex challenges facing contemporary cities. From revitalizing urban cores to developing new districts, we work at multiple scales to enhance the quality and character of urban environments.
            </p>
            <p className="text-lg">
              Through close collaboration with communities, governments, and developers, we create places that foster meaningful connections between people and their surroundings. Our designs respond to local context while introducing innovative solutions that make cities more livable, resilient, and distinctive.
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
              to="/projects?category=urban" 
              className="btn-primary"
              onMouseEnter={() => setCursorType('button')}
              onMouseLeave={() => setCursorType('default')}
            >
              View All Urban Design Projects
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
              <h3 className="text-xl font-bold mb-4">Context-Responsive</h3>
              <p className="text-gray-300">
                We design places that emerge from and enhance their surroundings, respecting the existing urban fabric while introducing thoughtful interventions that elevate the experience of a place. Our solutions are tailored to local climate, culture, and community needs.
              </p>
            </div>
            <div className="approach-card glass-card bg-opacity-20 p-8">
              <h3 className="text-xl font-bold mb-4">Sustainable & Resilient</h3>
              <p className="text-gray-300">
                Our designs integrate green infrastructure, promote walkability and transit use, and create spaces that adapt to changing environmental conditions. We develop urban systems that reduce resource consumption while enhancing comfort and quality of life.
              </p>
            </div>
            <div className="approach-card glass-card bg-opacity-20 p-8">
              <h3 className="text-xl font-bold mb-4">Human-Centered</h3>
              <p className="text-gray-300">
                We prioritize the human experience in our designs, creating places that support social connection, physical comfort, and psychological well-being. Our urban spaces are scaled for pedestrians, with attention to details that enrich daily life.
              </p>
            </div>
            <div className="approach-card glass-card bg-opacity-20 p-8">
              <h3 className="text-xl font-bold mb-4">Data-Informed</h3>
              <p className="text-gray-300">
                We leverage urban analytics and simulation tools to test scenarios and optimize designs. This evidence-based approach helps us create places that function effectively, maximize positive impacts, and respond intelligently to evolving urban conditions.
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
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Let's Shape the Future of Urban Life</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Whether you're developing a new district, revitalizing a neighborhood, or creating a vibrant public space, our urban design team can help bring your vision to life.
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

export default UrbanDesignPage; 