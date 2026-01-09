import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useCursor } from '../context/CursorContext';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ThreeBackground from '../components/three/ThreeBackground';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const disciplines = [
  {
    id: 'architecture',
    title: 'Architecture',
    description: 'Crafting innovative and sustainable architectural solutions for diverse contexts and needs.',
    image: 'https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  },
  {
    id: 'interior-design',
    title: 'Interior Design',
    description: 'Creating thoughtful interior spaces that balance aesthetics, functionality, and human experience.',
    image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  },
  {
    id: 'urban-design',
    title: 'Urban Design',
    description: 'Shaping cities and public spaces that foster community, sustainability, and quality of life.',
    image: 'https://images.pexels.com/photos/2129796/pexels-photo-2129796.png?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  },
  {
    id: 'landscape-architecture',
    title: 'Landscape Architecture',
    description: 'Designing outdoor environments that connect people with nature and enhance the built environment.',
    image: 'https://images.pexels.com/photos/2480828/pexels-photo-2480828.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  },
  {
    id: 'parametric-design',
    title: 'Parametric Design',
    description: 'Using computational design methods to explore innovative forms and optimize building performance.',
    image: 'https://images.pexels.com/photos/3183132/pexels-photo-3183132.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  },
  {
    id: 'sustainable-design',
    title: 'Sustainable Design',
    description: 'Integrating environmental responsibility into every aspect of the design and construction process.',
    image: 'https://images.pexels.com/photos/2041556/pexels-photo-2041556.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  },
  {
    id: 'experiential-design',
    title: 'Experiential Design',
    description: 'Creating meaningful spatial experiences that engage the senses and create lasting impressions.',
    image: 'https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  },
  {
    id: 'digital-visualization',
    title: 'Digital Visualization',
    description: 'Utilizing cutting-edge visualization technologies to communicate design concepts and experiences.',
    image: 'https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  }
];

const companies = [
  {
    name: 'Blubloom Interiors',
    description: 'Specialized interior design practice focusing on premium residential and commercial spaces.',
    logo: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  },
  {
    name: 'Blubloom XR',
    description: 'Extended reality studio focused on immersive architectural visualization and digital experiences.',
    logo: 'https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  },
  {
    name: 'Blubloom Consulting',
    description: 'Strategic design consultancy offering expertise in architectural programming and user experience.',
    logo: 'https://images.pexels.com/photos/3183153/pexels-photo-3183153.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'
  }
];

const DisciplinesPage: React.FC = () => {
  const headerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const companiesRef = useRef<HTMLDivElement>(null);
  const { setCursorType } = useCursor();

  useEffect(() => {
    // Animation for the header
    if (headerRef.current) {
      gsap.fromTo(
        headerRef.current.querySelectorAll('h1'),
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power2.out",
        }
      );
    }

    // Animation for disciplines list
    if (listRef.current) {
      gsap.fromTo(
        listRef.current.querySelectorAll('li'),
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.05,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: listRef.current,
            start: "top 80%",
          }
        }
      );
    }

    // Animation for companies section
    if (companiesRef.current) {
      gsap.fromTo(
        companiesRef.current.querySelectorAll('.company-card'),
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.2,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: companiesRef.current,
            start: "top 80%",
          }
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <div className="min-h-screen bg-neutral-900">
      {/* Hero Section with Three.js Background */}
      <section className="relative min-h-[40vh] flex items-center overflow-hidden">
        <ThreeBackground color="#0a1019" enablePostProcessing={true} />
        
        <div ref={headerRef} className="container mx-auto px-6 py-24 relative z-10 text-center">
          <h1 className="mb-16">Disciplines</h1>
        </div>
      </section>

      {/* Disciplines List */}
      <section className="container mx-auto px-6 py-16">
        <ul ref={listRef} className="disciplines-list grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {disciplines.map((discipline) => (
            <li 
              key={discipline.id}
              className="discipline-item"
              onMouseEnter={() => setCursorType('hover')}
              onMouseLeave={() => setCursorType('default')}
            >
              <Link 
                to={`/disciplines/${discipline.id}`} 
                className="discipline-link group"
              >
                <div className="aspect-[4/3] overflow-hidden mb-4">
                  <img 
                    src={discipline.image} 
                    alt={discipline.title} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="flex items-center">
                  <ArrowRight className="mr-3 opacity-0 transform -translate-x-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0 text-primary" size={18} />
                  <span className="text-xl font-light">{discipline.title}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Our Companies */}
      <section className="container mx-auto px-6 py-20">
        <h2 className="section-title mb-12">Our Companies</h2>
        
        <div ref={companiesRef} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {companies.map((company) => (
            <div 
              key={company.name}
              className="company-card glass-effect p-6 rounded-lg"
              onMouseEnter={() => setCursorType('hover')}
              onMouseLeave={() => setCursorType('default')}
            >
              <div className="aspect-video overflow-hidden mb-4 rounded-lg">
                <img 
                  src={company.logo} 
                  alt={company.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl mb-3">{company.name}</h3>
              <p className="text-neutral-300 mb-4">{company.description}</p>
              <Link 
                to={`/companies/${company.name.toLowerCase().replace(' ', '-')}`} 
                className="arrow-link text-sm"
              >
                Learn more
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* Contact CTA */}
      <section className="container mx-auto px-6 py-12 mb-20">
        <div className="glass-effect p-12 rounded-lg text-center">
          <h2 className="section-title mb-6">
            Have a question?<br />
            Want to work with us?
          </h2>
          <Link 
            to="/contact-us" 
            className="button-primary text-lg mx-auto mt-6 inline-block"
            onMouseEnter={() => setCursorType('hover')}
            onMouseLeave={() => setCursorType('default')}
          >
            Contact
          </Link>
        </div>
      </section>
    </div>
  );
};

export default DisciplinesPage; 