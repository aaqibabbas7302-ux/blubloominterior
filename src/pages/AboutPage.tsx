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
        { innerText: 0 },
        {
          innerText: target,
          duration: 2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: stats,
            start: "top 80%",
            toggleActions: "play none none reverse"
          },
          onUpdate: function() {
            stat.textContent = Math.ceil(this.targets()[0].innerText);
          }
        }
      );
    });
    
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} className="pt-20 pb-24">
      {/* Hero Banner */}
      <div 
        ref={heroRef} 
        className="relative h-[50vh] md:h-[70vh] overflow-hidden"
      >
        <img 
          src="https://images.pexels.com/photos/1170412/pexels-photo-1170412.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260" 
          alt="Blubloom Interiors" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <div className="text-center text-white px-6">
            <h1 className="mb-6">About Blubloom Interiors</h1>
            <p className="max-w-2xl mx-auto text-xl md:text-2xl font-light">
              A visionary architecture and interior design studio
            </p>
          </div>
        </div>
      </div>
      
      {/* Content */}
      <div ref={contentRef} className="container mx-auto px-6 py-24">
        <div className="max-w-3xl mx-auto">
          <div className="content-block mb-16">
            <h2 className="text-3xl md:text-4xl font-serif mb-8">Our Story</h2>
            <p className="text-lg text-neutral-700 mb-6">
              Founded in 2010, Blubloom Interiors began as a small practice with a big vision: to create 
              architecture that positively impacts people's lives and the environment. Our founders, 
              renowned architects with decades of experience, assembled a team of talented designers 
              who shared their passion for innovative and sustainable design.
            </p>
            <p className="text-lg text-neutral-700">
              Over the years, we've grown into an award-winning studio recognized for our distinctive 
              approach that balances bold creativity with practical functionality. Today, our diverse 
              team brings expertise from around the world, working collaboratively to push the boundaries 
              of what's possible in architecture and interior design.
            </p>
          </div>
          
          <div className="content-block mb-16">
            <h2 className="text-3xl md:text-4xl font-serif mb-8">Our Philosophy</h2>
            <p className="text-lg text-neutral-700 mb-6">
              At Blubloom Interiors, we believe that thoughtful design has the power to transform spaces, 
              communities, and lives. Our work is guided by three core principles:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
              <div className="border-t-2 border-primary pt-6">
                <h3 className="text-xl font-serif mb-4">Innovation</h3>
                <p className="text-neutral-700">
                  We embrace new ideas, technologies, and approaches to create forward-thinking designs 
                  that respond to contemporary challenges.
                </p>
              </div>
              <div className="border-t-2 border-primary pt-6">
                <h3 className="text-xl font-serif mb-4">Sustainability</h3>
                <p className="text-neutral-700">
                  Environmental responsibility is integral to our process, from material selection to 
                  energy-efficient systems and biophilic design strategies.
                </p>
              </div>
              <div className="border-t-2 border-primary pt-6">
                <h3 className="text-xl font-serif mb-4">Human-Centered</h3>
                <p className="text-neutral-700">
                  We design with people in mind, creating spaces that enhance wellbeing, foster connection, 
                  and adapt to changing needs.
                </p>
              </div>
            </div>
          </div>
          
          <div className="content-block">
            <h2 className="text-3xl md:text-4xl font-serif mb-8">Our Process</h2>
            <p className="text-lg text-neutral-700 mb-10">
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
                      <h3 className="text-xl font-serif mb-2">Discovery</h3>
                      <p className="text-neutral-700">
                        Research, site analysis, and client workshops to establish project goals and vision.
                      </p>
                    </div>
                  </li>
                  <li className="flex">
                    <span className="text-primary font-serif text-3xl mr-4">02</span>
                    <div>
                      <h3 className="text-xl font-serif mb-2">Concept Development</h3>
                      <p className="text-neutral-700">
                        Exploration of ideas through sketches, models, and preliminary designs.
                      </p>
                    </div>
                  </li>
                  <li className="flex">
                    <span className="text-primary font-serif text-3xl mr-4">03</span>
                    <div>
                      <h3 className="text-xl font-serif mb-2">Design Refinement</h3>
                      <p className="text-neutral-700">
                        Detailed development of the preferred concept with material and technical specifications.
                      </p>
                    </div>
                  </li>
                  <li className="flex">
                    <span className="text-primary font-serif text-3xl mr-4">04</span>
                    <div>
                      <h3 className="text-xl font-serif mb-2">Implementation</h3>
                      <p className="text-neutral-700">
                        Coordination with contractors and specialists to bring the design to life.
                      </p>
                    </div>
                  </li>
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Stats */}
      <div ref={statsRef} className="bg-neutral-100 py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-center">
            <div>
              <span className="stat-number text-5xl font-serif text-primary block mb-2">15</span>
              <span className="text-neutral-600 uppercase tracking-wider text-sm">Years Experience</span>
            </div>
            <div>
              <span className="stat-number text-5xl font-serif text-primary block mb-2">150</span>
              <span className="text-neutral-600 uppercase tracking-wider text-sm">Completed Projects</span>
            </div>
            <div>
              <span className="stat-number text-5xl font-serif text-primary block mb-2">25</span>
              <span className="text-neutral-600 uppercase tracking-wider text-sm">Design Awards</span>
            </div>
            <div>
              <span className="stat-number text-5xl font-serif text-primary block mb-2">35</span>
              <span className="text-neutral-600 uppercase tracking-wider text-sm">Team Members</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUsPage;