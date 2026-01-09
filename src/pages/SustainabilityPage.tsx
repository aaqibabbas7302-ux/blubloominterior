import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useCursor } from '../context/CursorContext';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ThreeBackground from '../components/three/ThreeBackground';

gsap.registerPlugin(ScrollTrigger);

const SustainabilityPage: React.FC = () => {
  const headerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLDivElement>(null);
  const { setCursorType } = useCursor();

  useEffect(() => {
    // Animation for the header section
    if (headerRef.current) {
      gsap.fromTo(
        headerRef.current.querySelectorAll('h1, p'),
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.2,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: headerRef.current,
            start: "top 70%",
          }
        }
      );
    }

    // Animation for content sections
    if (contentRef.current) {
      gsap.fromTo(
        contentRef.current.querySelectorAll('h2, p, .card'),
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: contentRef.current,
            start: "top 70%",
          }
        }
      );
    }

    // Animation for project cards
    if (projectsRef.current) {
      gsap.fromTo(
        projectsRef.current.querySelectorAll('.project-card'),
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.2,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: projectsRef.current,
            start: "top 70%",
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
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center overflow-hidden">
        <ThreeBackground color="#0a1019" enablePostProcessing={true} />
        <div className="video-container opacity-40">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="public/sustainability.mp4" type="video/mp4" />
          </video>
          <div className="video-overlay"></div>
        </div>
        
        <div ref={headerRef} className="container mx-auto px-6 py-24 relative z-10">
          <h1 className="mb-8">
            Creating a<br />
            Sustainable Future
          </h1>
          <div className="max-w-2xl">
            <p className="text-xl mb-4">Every day, our work at Blubloom Interiors tells the world a story about who we are and what we believe.</p>
            <p className="text-xl">As designers, we have the unique privilege of reimagining the world we share, and we see firsthand the power that our work can have toward the betterment of people, places and the planet.</p>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <div ref={contentRef} className="container mx-auto px-6 py-20">
        <div className="max-w-4xl mx-auto mb-24">
          <p className="text-xl leading-relaxed">
            Blubloom Interiors has been at the forefront of environmentally sustainable design solutions for architectural spaces since the formation of our practice. The future of architecture is an environmentally sustainable one, and we are committed to producing outcomes that are world-leading in reducing their impact on our environment, with an end goal of regenerative and climate-positive buildings.
          </p>
        </div>

        {/* Our Sustainable Legacy */}
        <div className="mb-24">
          <h2 className="section-title mb-12">
            Our Sustainable<br />
            Legacy
          </h2>
          
          <div ref={projectsRef} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Project 1 */}
            <article 
              className="project-card"
              onMouseEnter={() => setCursorType('hover')}
              onMouseLeave={() => setCursorType('default')}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img 
                  src="https://images.pexels.com/photos/2506988/pexels-photo-2506988.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                  alt="Harmony Center" 
                  className="w-full h-full object-cover"
                />
                <div className="project-card-overlay">
                  <p className="project-card-year">2023</p>
                  <h3 className="project-card-title">Harmony Center</h3>
                  {/* <Link to="/projects/harmony-center" className="project-card-link">
                    View
                  </Link> */}
                </div>
              </div>
            </article>
            
            {/* Project 2 */}
            <article 
              className="project-card"
              onMouseEnter={() => setCursorType('hover')}
              onMouseLeave={() => setCursorType('default')}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img 
                  src="https://images.pexels.com/photos/1095818/pexels-photo-1095818.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                  alt="Echo Residences" 
                  className="w-full h-full object-cover"
                />
                <div className="project-card-overlay">
                  <p className="project-card-year">2022</p>
                  <h3 className="project-card-title">Echo Residences</h3>
                    {/* <Link to="/projects/echo-residences" className="project-card-link">
                      View
                    </Link> */}
                </div>
              </div>
            </article>
            
            {/* Project 3 */}
            <article 
              className="project-card"
              onMouseEnter={() => setCursorType('hover')}
              onMouseLeave={() => setCursorType('default')}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img 
                  src="https://images.pexels.com/photos/911758/pexels-photo-911758.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                  alt="Verdant Tower" 
                  className="w-full h-full object-cover"
                />
                <div className="project-card-overlay">
                  <p className="project-card-year">2021</p>
                  <h3 className="project-card-title">Verdant Tower</h3>
                  {/* <Link to="/projects/verdant-tower" className="project-card-link">
                    View
                  </Link> */}
                </div>
              </div>
            </article>
          </div>
        </div>

        {/* Commitment to Zero Carbon */}
        <div className="mb-24">
          <h2 className="section-title mb-12">
            Commitment to Zero<br />
            Carbon Projects
          </h2>
          
          <div className="max-w-4xl">
            <p className="text-xl mb-12">
              We're dedicated to delivering zero carbon projects by 2030. Learn how we're measuring and tracking the environmental impact of our projects and utilizing recognized frameworks to achieve this goal.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="glass-effect p-8">
                <h3 className="text-2xl mb-4">Zero Carbon Certification</h3>
                <p className="mb-4">
                  Blubloom Interiors is committed to achieving zero carbon certification from recognized environmental institutes for all major projects. Our Echo Residences project has already been recognized as a net-zero carbon building, setting a new standard in residential architecture.
                </p>
                {/* <Link 
                  to="/projects/echo-residences" 
                  className="arrow-link"
                  onMouseEnter={() => setCursorType('hover')}
                  onMouseLeave={() => setCursorType('default')}
                >
                  Echo Residences
                </Link> */}
              </div>
              
              <div className="glass-effect p-8">
                <h3 className="text-2xl mb-4">Environmental Impact Measurement</h3>
                <p>
                  We are accounting for both operational carbon – the amount of carbon emitted during the operational phase of the project, also known as the total energy needed to operate the project over its life – and embodied carbon, the amount of carbon emitted in producing the materials needed for construction.
                </p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Leading by Example */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24 items-center">
          <div>
            <h2 className="section-title mb-8">
              Leading by<br />
              Example
            </h2>
            <p className="text-xl mb-8">
              Sustainability at Blubloom Interiors means ensuring we lead by example. We strive to operate our offices in an environmentally responsible way and have been awarded carbon neutrality certification in the operations of our global offices.
            </p>
              <Link 
                to="/news/blubloom-carbon-neutral" 
              className="arrow-link"
              onMouseEnter={() => setCursorType('hover')}
              onMouseLeave={() => setCursorType('default')}
            >
              Read the article
            </Link>
          </div>
          
          <div className="glass-effect p-8">
            <h3 className="text-2xl mb-6">Our Road Map</h3>
            <p className="mb-6">
              We are now tracking our firm's global operational emissions (scopes 1, 2, and select scope 3) annually. The primary intent of this exercise is to be transparent. We will find areas to make reductions and then purchase credible and verifiable offsets each year accordingly. By 2030, we will expand GHG emissions tracking to account for all applicable scope 3 emissions.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
              <div className="text-center">
                <span className="text-3xl text-primary block mb-2">1</span>
                <h4 className="text-sm mb-2">Direct emissions owned or controlled by Blubloom Interiors</h4>
              </div>
              <div className="text-center">
                <span className="text-3xl text-primary block mb-2">2</span>
                <h4 className="text-sm mb-2">Indirect emissions from purchased electricity to operate our offices</h4>
              </div>
              <div className="text-center">
                <span className="text-3xl text-primary block mb-2">3</span>
                <h4 className="text-sm mb-2">Indirect emissions that occur in the value chain of our company</h4>
              </div>
            </div>
          </div>
        </div>
        
        {/* Sustainability Updates */}
        <div>
          <h2 className="section-title mb-12">Sustainability Updates</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <article className="glass-effect p-6">
              <p className="text-primary text-sm mb-2">News</p>
              <p className="text-sm text-neutral-400 mb-4">December 15, 2024</p>
              <h3 className="text-xl mb-4">Blubloom Interiors Collaborates with Environmental Institute on New Sustainable Design Practices</h3>
              <Link 
                to="/news/sustainable-design-collaboration" 
                className="arrow-link"
                onMouseEnter={() => setCursorType('hover')}
                onMouseLeave={() => setCursorType('default')}
              >
                Read more
              </Link>
            </article>
            
            <article className="glass-effect p-6">
              <p className="text-primary text-sm mb-2">News</p>
              <p className="text-sm text-neutral-400 mb-4">November 5, 2024</p>
              <h3 className="text-xl mb-4">Renewable Energy Integration: Our Approach to Net-Zero Building Design</h3>
              <Link 
                to="/news/renewable-energy-integration" 
                className="arrow-link"
                onMouseEnter={() => setCursorType('hover')}
                onMouseLeave={() => setCursorType('default')}
              >
                Read more
              </Link>
            </article>
          </div>
          
          <div className="mt-8 text-center">
            <Link 
              to="/news" 
              className="arrow-link"
              onMouseEnter={() => setCursorType('hover')}
              onMouseLeave={() => setCursorType('default')}
            >
              View all
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SustainabilityPage; 