import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useCursor } from '../context/CursorContext';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ThreeBackground from '../components/three/ThreeBackground';

gsap.registerPlugin(ScrollTrigger);

const DigitalFuturePage: React.FC = () => {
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
            <source src="public/digital.mp4" type="video/mp4" />
          </video>
          <div className="video-overlay"></div>
        </div>
        
        <div ref={headerRef} className="container mx-auto px-6 py-24 relative z-10">
          <h1 className="mb-8">Digital Future</h1>
          <div className="max-w-2xl">
            <p className="text-xl mb-4">
              Our architectural projects are often vast in scale, which means they can take years to reach completion. With the speed at which technology advances, there is a danger that these buildings might be outdated before the first occupants have even moved in.
            </p>
            <p className="text-xl">
              Our Digital Futures team is a collection of forward-thinking designers who explore and create new technologies that propel our designs into exciting new frontiers, and result in buildings that not only stand the test of time but define the future.
            </p>
          </div>
        </div>
      </section>

      {/* Content Section */}
      <div ref={contentRef} className="container mx-auto px-6 py-20">
        <div className="max-w-4xl mx-auto mb-24">
          <p className="text-xl leading-relaxed">
            For over a decade, Blubloom Interiors has been a driving force for innovation in architecture and interior design, consistently raising the bar with each new space that we create. Through our ongoing exploration of the digital realm, we have maintained a position of leadership, while propelling the advancement of technology in our industry.
          </p>
          <p className="text-xl leading-relaxed mt-6">
            Our team is focused on cutting-edge digital products, leveraging our Intellectual Property through big data management, analysis-driven design, and the incorporation of new generative processes.
          </p>
        </div>

        {/* Featured Projects */}
        <div className="mb-24">
          <h2 className="section-title mb-12">Featured Projects</h2>
          
          <div ref={projectsRef} className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Project 1 */}
            <article 
              className="project-card"
              onMouseEnter={() => setCursorType('hover')}
              onMouseLeave={() => setCursorType('default')}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img 
                  src="https://images.pexels.com/photos/1797158/pexels-photo-1797158.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                  alt="Nexus Innovation Hub" 
                  className="w-full h-full object-cover"
                />
                <div className="project-card-overlay">
                  <p className="project-card-year">2025</p>
                  <h3 className="project-card-title">Nexus Innovation Hub</h3>
                  <Link to="/projects/nexus-innovation-hub" className="project-card-link">
                    View
                  </Link>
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
                  src="https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                  alt="Digital Experience Center" 
                  className="w-full h-full object-cover"
                />
                <div className="project-card-overlay">
                  <p className="project-card-year">2023</p>
                  <h3 className="project-card-title">Digital Experience Center</h3>
                  <Link to="/projects/digital-experience-center" className="project-card-link">
                    View
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>

        {/* Areas of Digital Innovation */}
        <div className="mb-24">
          <h2 className="section-title mb-12">
            Areas of Digital<br />
            Innovation
          </h2>
          
          <div className="max-w-4xl mb-10">
            <p className="text-xl">
              The goal of the Digital team is simple: to keep driving Blubloom Interiors forward, offering new products, services and insights that boost functionality for our clients and enhance the experience of their users. With that aim, we focus our attention in four key areas.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-16">
            <div>
              <h3 className="text-2xl mb-4">Data and Analytics</h3>
              <p className="mb-4">
                When you're designing spaces for thousands of people across residential, commercial, and cultural contexts, you have access to a huge amount of data. Understand how to analyze that data effectively and it becomes a very powerful tool.
              </p>
              <p>
                Through our work, we generate and process a staggering amount of information collected from millions of data points across all our projects. We use that information to gain a deeper understanding of the spaces we design, as well as the changing needs and habits of the people who use them, throughout all phases of the building's life cycle. At its simplest, this improves our own knowledge, but it also allows us to help our clients and our partners.
              </p>
            </div>
            
            <div>
              <h3 className="text-2xl mb-4">Design Optimization</h3>
              <p className="mb-4">
                When a client approaches us at the very earliest stages of a project — possibly before they even know what it is they actually need — we're able to use our resources to analyze their requirements and existing spaces. Based on this data, and data gathered from our other projects, we help them identify the route forward that's most suitable for them and for their budget.
              </p>
              <p>
                We might suggest simple functional improvements, major space modifications, or in some cases, a completely new approach to their architectural needs. We supply costs and timeframes for each scenario, as well as detailed data that predicts future adaptability and enhancements to the user experience. This helps eliminate risk so that our clients can make decisions with confidence.
              </p>
            </div>
            
            <div>
              <h3 className="text-2xl mb-4">Digital Products</h3>
              <p className="mb-4">
                Our knowledge of architectural design is our most valuable asset, and our Digital Products team draws on that strength to create products that will benefit the other designers in our practice, as well as our partners and collaborators.
              </p>
              <p>
                This might include custom programs, plug-ins for our platforms, and tools to increase the quality and efficiency of our work. Some of these new tools have had a dramatic impact. For example, we have built new tools that let us calculate building performance metrics in minutes rather than days, significantly accelerating our design process while improving quality.
              </p>
            </div>
            
            <div>
              <h3 className="text-2xl mb-4">Digital Delivery</h3>
              <p className="mb-4">
                The complexity of our projects means that we have to constantly push the boundaries of what industry-standard software can do, as well as improving the efficiency of standard delivery methodologies so that they work at the scales we require. To do this, we're constantly developing innovative new tools and workflows for ourselves and for our partners.
              </p>
              <p>
                During the design and delivery of the Nexus Innovation Hub, we worked with numerous consultants and partners to develop a brand new methodology of BIM management. This has streamlined the delivery process and drastically improved the efficiency of our collaborative workflows.
              </p>
            </div>
          </div>
        </div>
        
        {/* Digital Product */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-24 items-center">
          <div>
            <p className="text-primary text-sm mb-2">Digital Product</p>
            <h2 className="section-title mb-8">SpaceTwin</h2>
            <p className="text-xl mb-8">
              SpaceTwin is an immersive 3D web platform from Blubloom Interiors that transforms the process of visualizing a real-world space, whether as part of the design and review process, or once the space is fully constructed. It enables property owners and operators to seamlessly explore, visualize, and create digital content within their space.
            </p>
            <Link 
              to="/products/spacetwin" 
              className="arrow-link"
              onMouseEnter={() => setCursorType('hover')}
              onMouseLeave={() => setCursorType('default')}
            >
              Learn more about SpaceTwin
            </Link>
          </div>
          
          <div className="glass-effect p-6">
            <img 
              src="https://images.pexels.com/photos/3183193/pexels-photo-3183193.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
              alt="SpaceTwin Platform" 
              className="w-full h-auto rounded"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DigitalFuturePage; 