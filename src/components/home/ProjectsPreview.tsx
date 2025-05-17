import React, { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCursor } from '../../context/CursorContext';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FileText } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    title: 'Skyline Residences',
    category: 'Residential',
    year: '2025',
    image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
    pdf: '/projects/skyline-residences.pdf'
  },
  {
    id: 2,
    title: 'Azure Office Complex',
    category: 'Commercial',
    year: '2024',
    image: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
    pdf: '/projects/azure-office.pdf'
  },
  {
    id: 3,
    title: 'Emerald Gardens Hotel',
    category: 'Hospitality',
    year: '2023',
    image: 'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
    pdf: '/projects/emerald-gardens.pdf'
  },
];

const ProjectsPreview: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);
  const { setCursorType } = useCursor();

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const projectsContainer = projectsRef.current;
    
    if (!section || !title || !projectsContainer) return;
    
    // Animate section title on scroll
    gsap.fromTo(
      title,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        scrollTrigger: {
          trigger: section,
          start: "top 70%",
          toggleActions: "play none none reverse"
        },
        ease: "power3.out"
      }
    );
    
    // Animate project cards on scroll
    gsap.fromTo(
      projectsContainer.children,
      { y: 100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.2,
        scrollTrigger: {
          trigger: projectsContainer,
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
    <section ref={sectionRef} className="section bg-neutral-900 py-32">
      <div className="container mx-auto px-6">
        <h2 ref={titleRef} className="section-title mb-16">Featured Projects</h2>
        
        <div ref={projectsRef} className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {projects.map(project => (
            <article 
              key={project.id} 
              className="project-card"
              onMouseEnter={() => setCursorType('hover')}
              onMouseLeave={() => setCursorType('default')}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover"
                />
                <div className="project-card-overlay">
                  <a 
                    href={project.pdf} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="absolute top-4 right-4 bg-neutral-900/40 backdrop-blur-sm text-white p-3 rounded-full hover:bg-primary transition-colors duration-300"
                    aria-label={`View ${project.title} PDF`}
                  >
                    <FileText size={18} />
                  </a>
                  <p className="project-card-year">{project.year}</p>
                  <h3 className="project-card-title">{project.title}</h3>
                  <Link to={`/projects/${project.id}`} className="project-card-link">
                    View
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
        
        <div className="mt-16">
          <Link 
            to="/projects" 
            className="arrow-link"
            onMouseEnter={() => setCursorType('hover')}
            onMouseLeave={() => setCursorType('default')}
          >
            View All Projects
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProjectsPreview;