import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const AboutUsPage: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const section = sectionRef.current;
    const hero = heroRef.current;
    const content = contentRef.current;
    const stats = statsRef.current;
    
    if (!section || !hero || !content || !stats) return;
    
    // Hero parallax effect
    gsap.fromTo(
      hero.querySelector('img'),
      { y: 0 },
      {
        y: -100,
        ease: "none",
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      }
    );
    
    // Animate content sections
    const contentBlocks = content.querySelectorAll('.content-block');
    contentBlocks.forEach((block, index) => {
      gsap.fromTo(
        block,
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          scrollTrigger: {
            trigger: block,
            start: "top 80%",
            toggleActions: "play none none reverse"
          },
          ease: "power3.out",
          delay: index * 0.2
        }
      );
    });
    
    // Animate stats counting
    const statNumbers = stats.querySelectorAll('.stat-number');
    statNumbers.forEach(stat => {
      const target = parseInt(stat.textContent || '0', 10);
      gsap.fromTo(
        stat,
        { innerText: '0' },
        {
          innerText: target.toString(),
          duration: 2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: stats,
            start: "top 80%",
            toggleActions: "play none none reverse"
          },
          onUpdate: function() {
            this.targets()[0].textContent = Math.ceil(parseFloat(this.targets()[0].textContent || '0')).toString();
          }
        }
      );
    });
    
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} className="pt-20 pb-24 bg-neutral-900">
      {/* Hero Banner */}
      <div 
        ref={heroRef} 
        className="relative h-[50vh] md:h-[70vh] overflow-hidden"
      >
        <video 
          src="public/aboutus.mp4" 
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="public/aboutus.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <div className="text-center text-white px-6">
            <h1 className="mb-6" style={{ fontFamily: 'Arial' }}>About Blubloom Interiors</h1>
            <p className="max-w-2xl mx-auto text-xl md:text-2xl font-light" style={{ fontFamily: 'Arial' }}>
              A visionary architecture and interior design studio
            </p>
          </div>
        </div>
      </div>
      
      {/* Content */}
      <div ref={contentRef} className="container mx-auto px-6 py-24">
        <div className="max-w-3xl mx-auto">
          <div className="content-block mb-16">
            <h2 className="text-3xl md:text-4xl mb-8 text-white" style={{ fontFamily: 'Arial' }}>Our Story</h2>
            <p className="text-lg text-white mb-6" style={{ fontFamily: 'Arial' }}>
              Founded in 2010, Blubloom Interiors began as a small practice with a big vision: to create 
              architecture that positively impacts people's lives and the environment. Our founders, 
              renowned architects with decades of experience, assembled a team of talented designers 
              who shared their passion for innovative and sustainable design.
            </p>
            <p className="text-lg text-white" style={{ fontFamily: 'Arial' }}>
              Over the years, we've grown into an award-winning studio recognized for our distinctive 
              approach that balances bold creativity with practical functionality. Today, our diverse 
              team brings expertise from around the world, working collaboratively to push the boundaries 
              of what's possible in architecture and interior design.
            </p>
          </div>
          
          <div className="content-block mb-16">
            <h2 className="text-3xl md:text-4xl mb-8 text-white" style={{ fontFamily: 'Arial' }}>Our Philosophy</h2>
            <p className="text-lg text-white mb-6" style={{ fontFamily: 'Arial' }}>
              At Blubloom Interiors, we believe that thoughtful design has the power to transform spaces, 
              communities, and lives. Our work is guided by three core principles:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
              <div className="border-t-2 border-primary pt-6">
                <h3 className="text-xl mb-4 text-white" style={{ fontFamily: 'Arial' }}>Innovation</h3>
                <p className="text-white" style={{ fontFamily: 'Arial' }}>
                  We embrace new ideas, technologies, and approaches to create forward-thinking designs 
                  that respond to contemporary challenges.
                </p>
              </div>
              <div className="border-t-2 border-primary pt-6">
                <h3 className="text-xl mb-4 text-white" style={{ fontFamily: 'Arial' }}>Sustainability</h3>
                <p className="text-white" style={{ fontFamily: 'Arial' }}>
                  Environmental responsibility is integral to our process, from material selection to 
                  energy-efficient systems and biophilic design strategies.
                </p>
              </div>
              <div className="border-t-2 border-primary pt-6">
                <h3 className="text-xl mb-4 text-white" style={{ fontFamily: 'Arial' }}>Human-Centered</h3>
                <p className="text-white" style={{ fontFamily: 'Arial' }}>
                  We design with people in mind, creating spaces that enhance wellbeing, foster connection, 
                  and adapt to changing needs.
                </p>
              </div>
            </div>
          </div>
          
          <div className="content-block">
            <h2 className="text-3xl md:text-4xl mb-8 text-white" style={{ fontFamily: 'Arial' }}>Our Process</h2>
            <p className="text-lg text-white mb-10" style={{ fontFamily: 'Arial' }}>
              Our collaborative design process begins with deep listening and research to understand the 
              unique contexts, constraints, and opportunities of each project. We engage clients as partners 
              throughout the journey, from initial concept to final execution, ensuring that the finished 
              space exceeds expectations and stands the test of time.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
              <div>
                <img 
                  src="https://images.pexels.com/photos/3153198/pexels-photo-3153198.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260" 
                  alt="Design Process" 
                  className="w-full h-80 object-cover"
                />
              </div>
              <div>
                <ol className="space-y-6">
                  <li className="flex">
                    <span className="text-primary font-serif text-3xl mr-4">01</span>
                    <div>
                      <h3 className="text-xl mb-2 text-white" style={{ fontFamily: 'Arial' }}>Discovery</h3>
                      <p className="text-white" style={{ fontFamily: 'Arial' }}>
                        Research, site analysis, and client workshops to establish project goals and vision.
                      </p>
                    </div>
                  </li>
                  <li className="flex">
                    <span className="text-primary font-serif text-3xl mr-4">02</span>
                    <div>
                      <h3 className="text-xl mb-2 text-white" style={{ fontFamily: 'Arial' }}>Concept Development</h3>
                      <p className="text-white" style={{ fontFamily: 'Arial' }}>
                        Exploration of ideas through sketches, models, and preliminary designs.
                      </p>
                    </div>
                  </li>
                  <li className="flex">
                    <span className="text-primary font-serif text-3xl mr-4">03</span>
                    <div>
                      <h3 className="text-xl mb-2 text-white" style={{ fontFamily: 'Arial' }}>Design Refinement</h3>
                      <p className="text-white" style={{ fontFamily: 'Arial' }}>
                        Detailed development of the preferred concept with material and technical specifications.
                      </p>
                    </div>
                  </li>
                  <li className="flex">
                    <span className="text-primary font-serif text-3xl mr-4">04</span>
                    <div>
                      <h3 className="text-xl mb-2 text-white" style={{ fontFamily: 'Arial' }}>Implementation</h3>
                      <p className="text-white" style={{ fontFamily: 'Arial' }}>
                        Coordination with contractors and specialists to bring the design to life.
                      </p>
                    </div>
                  </li>
                </ol>
              </div>
            </div>
          </div>
          
          {/* News Section */}
          <div className="content-block mb-16">
            <h2 className="text-3xl md:text-4xl mb-8 text-white" style={{ fontFamily: 'Arial' }}>News</h2>
            <p className="text-lg text-white mb-6" style={{ fontFamily: 'Arial' }}>
              Stay updated with the latest developments, projects, and innovations from Blubloom Interiors.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="glass-card p-6">
                <h3 className="text-xl mb-3 text-white" style={{ fontFamily: 'Arial' }}>Blubloom Interiors Wins Design Award</h3>
                <p className="text-sm text-white opacity-70 mb-3" style={{ fontFamily: 'Arial' }}>June 15, 2023</p>
                <p className="text-white mb-4" style={{ fontFamily: 'Arial' }}>
                  Our Harmony Cultural Complex project receives international recognition for innovative sustainability features.
                </p>
                <a href="/news/design-award" className="text-primary" style={{ fontFamily: 'Arial' }}>Read More →</a>
              </div>
              <div className="glass-card p-6">
                <h3 className="text-xl mb-3 text-white" style={{ fontFamily: 'Arial' }}>New Studio Opening</h3>
                <p className="text-sm text-white opacity-70 mb-3" style={{ fontFamily: 'Arial' }}>May 2, 2023</p>
                <p className="text-white mb-4" style={{ fontFamily: 'Arial' }}>
                  Blubloom Interiors expands with a new design studio in Berlin, bringing our innovative approach to Central Europe.
                </p>
                <a href="/news/berlin-studio" className="text-primary" style={{ fontFamily: 'Arial' }}>Read More →</a>
              </div>
              <div className="glass-card p-6">
                <h3 className="text-xl mb-3 text-white" style={{ fontFamily: 'Arial' }}>Sustainability Initiative</h3>
                <p className="text-sm text-white opacity-70 mb-3" style={{ fontFamily: 'Arial' }}>April 10, 2023</p>
                <p className="text-white mb-4" style={{ fontFamily: 'Arial' }}>
                  Announcing our commitment to carbon-neutral operations by 2025 and sustainable designs for all new projects.
                </p>
                <a href="/news/sustainability-initiative" className="text-primary" style={{ fontFamily: 'Arial' }}>Read More →</a>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Stats */}
      <div ref={statsRef} className="bg-neutral-800 py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            <div>
              <span className="stat-number text-5xl text-primary block mb-2" style={{ fontFamily: 'Arial' }}>15</span>
              <span className="text-white uppercase tracking-wider text-sm" style={{ fontFamily: 'Arial' }}>Years Experience</span>
            </div>
            <div>
              <span className="stat-number text-5xl text-primary block mb-2" style={{ fontFamily: 'Arial' }}>150</span>
              <span className="text-white uppercase tracking-wider text-sm" style={{ fontFamily: 'Arial' }}>Completed Projects</span>
            </div>
            <div>
              <span className="stat-number text-5xl text-primary block mb-2" style={{ fontFamily: 'Arial' }}>25</span>
              <span className="text-white uppercase tracking-wider text-sm" style={{ fontFamily: 'Arial' }}>Design Awards</span>
            </div>
            <div>
              <span className="stat-number text-5xl text-primary block mb-2" style={{ fontFamily: 'Arial' }}>35</span>
              <span className="text-white uppercase tracking-wider text-sm" style={{ fontFamily: 'Arial' }}>Team Members</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUsPage; 