import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useCursor } from '../context/CursorContext';
import { FileText } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  pdf: string;
  featured?: boolean;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Skyline Residences',
    category: 'Residential',
    image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
    pdf: '/projects/skyline-residences.pdf',
    featured: true
  },
  {
    id: 2,
    title: 'Azure Office Complex',
    category: 'Commercial',
    image: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
    pdf: '/projects/azure-office.pdf',
    featured: true
  },
  {
    id: 3,
    title: 'Emerald Gardens Hotel',
    category: 'Hospitality',
    image: 'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
    pdf: '/projects/emerald-gardens.pdf',
    featured: true
  },
  {
    id: 4,
    title: 'Serene Spa Retreat',
    category: 'Commercial',
    image: 'https://images.pexels.com/photos/3951355/pexels-photo-3951355.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
    pdf: '/projects/serene-spa.pdf'
  },
  {
    id: 5,
    title: 'Urban Loft Apartments',
    category: 'Residential',
    image: 'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
    pdf: '/projects/urban-loft.pdf'
  },
  {
    id: 6,
    title: 'Modern Museum Gallery',
    category: 'Cultural',
    image: 'https://images.pexels.com/photos/3689532/pexels-photo-3689532.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
    pdf: '/projects/modern-museum.pdf'
  },
  {
    id: 7,
    title: 'Harbor View Restaurant',
    category: 'Hospitality',
    image: 'https://images.pexels.com/photos/260922/pexels-photo-260922.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
    pdf: '/projects/harbor-restaurant.pdf'
  },
  {
    id: 8,
    title: 'Coastal Retreat Villa',
    category: 'Residential',
    image: 'https://images.pexels.com/photos/2102587/pexels-photo-2102587.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
    pdf: '/projects/coastal-villa.pdf'
  },
  {
    id: 9,
    title: 'Tech Innovation Center',
    category: 'Commercial',
    image: 'https://images.pexels.com/photos/1098982/pexels-photo-1098982.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
    pdf: '/projects/tech-center.pdf'
  }
];

const categories = ['All', 'Residential', 'Commercial', 'Hospitality', 'Cultural'];

const ProjectsPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [filteredProjects, setFilteredProjects] = useState<Project[]>(projects);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const filterRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const { setCursorType } = useCursor();

  useEffect(() => {
    const section = sectionRef.current;
    const filter = filterRef.current;
    const projectsContainer = projectsRef.current;
    
    if (!section || !filter || !projectsContainer) return;
    
    // Animate section on load
    const tl = gsap.timeline();
    
    tl.fromTo(
      filter.children,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", stagger: 0.1 },
      0.5
    );
    
    return () => {
      tl.kill();
    };
  }, []);

  useEffect(() => {
    if (activeCategory === 'All') {
      setFilteredProjects(projects);
    } else {
      setFilteredProjects(projects.filter(project => project.category === activeCategory));
    }
  }, [activeCategory]);

  useEffect(() => {
    if (projectsRef.current) {
      // Animate project items when filtered
      gsap.fromTo(
        projectsRef.current.children,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "power3.out" }
      );
    }
  }, [filteredProjects]);

  useEffect(() => {
    if (selectedProject && modalRef.current) {
      // Animate modal opening
      gsap.fromTo(
        modalRef.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" }
      );
    }
  }, [selectedProject]);

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
  };

  const openModal = (project: Project) => {
    setSelectedProject(project);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setSelectedProject(null);
    document.body.style.overflow = 'auto';
  };

  return (
    <>
      <section ref={sectionRef} className="pt-32 pb-24 px-8 md:px-16 lg:px-24">
        <div className="container mx-auto">
          <h1 className="text-center mb-16">Our Projects</h1>
          
          {/* Filter */}
          <div 
            ref={filterRef} 
            className="flex flex-wrap justify-center mb-16"
          >
            {categories.map(category => (
              <button
                key={category}
                onClick={() => handleCategoryChange(category)}
                className={`mx-3 mb-4 px-4 py-2 text-sm uppercase tracking-wider transition-colors ${
                  activeCategory === category 
                    ? 'text-white bg-primary' 
                    : 'text-gray-600 hover:text-primary'
                }`}
                onMouseEnter={() => setCursorType('hover')}
                onMouseLeave={() => setCursorType('default')}
              >
                {category}
              </button>
            ))}
          </div>
          
          {/* Projects Grid */}
          <div 
            ref={projectsRef} 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map(project => (
              <div 
                key={project.id} 
                className="project-card"
                onMouseEnter={() => setCursorType('hover')}
                onMouseLeave={() => setCursorType('default')}
                onClick={() => openModal(project)}
              >
                <div className="relative aspect-[4/3] overflow-hidden cursor-pointer">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-700 ease-out-expo hover:scale-110"
                  />
                  <div className="project-card-overlay">
                    <div className="bg-white text-gray-900 p-3 rounded-full">
                      <FileText size={20} />
                    </div>
                  </div>
                </div>
                <div className="mt-4">
                  <span className="text-sm text-neutral-500 uppercase tracking-wider">{project.category}</span>
                  <h3 className="text-xl font-serif mt-1">{project.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Modal */}
      {selectedProject && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4"
          onClick={closeModal}
        >
          <div 
            ref={modalRef}
            className="bg-white max-w-4xl w-full max-h-[90vh] overflow-auto rounded"
            onClick={e => e.stopPropagation()}
          >
            <div className="relative">
              <img 
                src={selectedProject.image} 
                alt={selectedProject.title} 
                className="w-full h-[40vh] object-cover"
              />
              <button 
                onClick={closeModal}
                className="absolute top-4 right-4 bg-white text-gray-900 w-10 h-10 rounded-full flex items-center justify-center"
                onMouseEnter={() => setCursorType('hover')}
                onMouseLeave={() => setCursorType('default')}
              >
                ✕
              </button>
            </div>
            <div className="p-8">
              <span className="text-sm text-neutral-500 uppercase tracking-wider">{selectedProject.category}</span>
              <h2 className="text-3xl font-serif mt-2 mb-6">{selectedProject.title}</h2>
              <p className="text-neutral-700 mb-8">
                This project showcases our commitment to innovative design and sustainable architecture.
                Through thoughtful space planning and material selection, we created a harmonious environment
                that balances functionality with aesthetic excellence.
              </p>
              <a 
                href={selectedProject.pdf}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 hover:bg-primary/90 transition-colors"
                onMouseEnter={() => setCursorType('hover')}
                onMouseLeave={() => setCursorType('default')}
              >
                <FileText size={20} />
                <span>Download Project PDF</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProjectsPage;