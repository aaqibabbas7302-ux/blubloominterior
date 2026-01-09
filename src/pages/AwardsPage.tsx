import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Award {
  id: number;
  title: string;
  organization: string;
  year: number;
  project: string;
  description: string;
}

const awards: Award[] = [
  {
    id: 1,
    title: 'Excellence in Sustainable Design',
    organization: 'American Institute of Architects',
    year: 2024,
    project: 'Skyline Residences',
    description: 'Recognized for innovative sustainable solutions in residential architecture.'
  },
  {
    id: 2,
    title: 'Best Commercial Interior',
    organization: 'International Design Awards',
    year: 2023,
    project: 'Azure Office Complex',
    description: 'Honored for creating a workspace that balances functionality with aesthetic excellence.'
  },
  {
    id: 3,
    title: 'Urban Design Award',
    organization: 'National Urban Planning Association',
    year: 2023,
    project: 'Riverside Development',
    description: 'Celebrated for thoughtful integration of architecture with urban context.'
  },
  {
    id: 4,
    title: 'Innovation in Hospitality Design',
    organization: 'Hospitality Design Magazine',
    year: 2022,
    project: 'Emerald Gardens Hotel',
    description: 'Recognized for pushing boundaries in luxury hotel design.'
  },
  {
    id: 5,
    title: 'Emerging Firm of the Year',
    organization: 'Architectural Digest',
    year: 2021,
    project: 'Overall Portfolio',
    description: 'Honored for consistently exceptional work across diverse project types.'
  },
  {
    id: 6,
    title: 'Cultural Space of the Year',
    organization: 'Design & Architecture Awards',
    year: 2020,
    project: 'Modern Museum Gallery',
    description: 'Awarded for creating an inspiring space for cultural engagement.'
  },
  {
    id: 7,
    title: 'Best Adaptive Reuse',
    organization: 'Heritage Preservation Council',
    year: 2019,
    project: 'Historic Factory Conversion',
    description: 'Recognized for sensitive transformation of historical building into modern use.'
  },
  {
    id: 8,
    title: 'Green Building Leadership',
    organization: 'Sustainable Building Council',
    year: 2018,
    project: 'Eco Office Headquarters',
    description: 'Honored for exceptional environmental performance and innovative green technologies.'
  }
];

const AwardsPage: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const timeline = timelineRef.current;
    
    if (!section || !title || !timeline) return;
    
    // Animate section title
    gsap.fromTo(
      title.children,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out", stagger: 0.2 }
    );
    
    // Animate timeline
    const timelineItems = timeline.querySelectorAll('.timeline-item');
    timelineItems.forEach((item, index) => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: item,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      });
      
      tl.fromTo(
        item.querySelector('.timeline-marker'),
        { scale: 0 },
        { scale: 1, duration: 0.6, ease: "back.out(1.7)" }
      ).fromTo(
        item.querySelector('.timeline-content'),
        { x: -50, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
        "-=0.3"
      );
    });
    
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);

  // Group awards by year
  const awardsByYear: Record<number, Award[]> = awards.reduce((acc, award) => {
    if (!acc[award.year]) {
      acc[award.year] = [];
    }
    acc[award.year].push(award);
    return acc;
  }, {} as Record<number, Award[]>);
  
  // Sort years in descending order
  const sortedYears = Object.keys(awardsByYear).map(Number).sort((a, b) => b - a);

  return (
    <section ref={sectionRef} className="pt-32 pb-24 px-8 md:px-16 lg:px-24">
      <div className="container mx-auto">
        <div ref={titleRef} className="text-center mb-20">
          <h1 className="mb-6">Awards & Recognition</h1>
          <p className="max-w-2xl mx-auto text-lg text-neutral-700">
            Our commitment to excellence in architecture and design has been recognized
            with numerous prestigious awards and honors throughout our history.
          </p>
        </div>
        
        <div ref={timelineRef} className="max-w-3xl mx-auto">
          {sortedYears.map(year => (
            <div key={year} className="mb-16">
              <h2 className="text-4xl font-serif text-primary mb-8">{year}</h2>
              
              <div className="space-y-12">
                {awardsByYear[year].map(award => (
                  <div key={award.id} className="timeline-item">
                    <div className="timeline-marker"></div>
                    <div className="timeline-content">
                      <h3 className="text-xl font-serif mb-2">{award.title}</h3>
                      <div className="flex flex-wrap text-sm text-neutral-500 mb-3">
                        <span className="mr-4">{award.organization}</span>
                        <span>Project: {award.project}</span>
                      </div>
                      <p className="text-neutral-700">
                        {award.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        {/* Press Quotes */}
        <div className="mt-24 bg-neutral-100 p-12">
          <h2 className="text-center text-3xl font-serif mb-12">Press Recognition</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <blockquote className="italic text-neutral-700 border-l-4 border-primary pl-6">
              <p className="mb-4">
                "Blubloom Interiors consistently delivers designs that are both visionary and functional,
                setting new standards in architectural excellence."
              </p>
              <footer className="text-sm">
                <strong>— Architectural Digest</strong>, 2023
              </footer>
            </blockquote>
            
            <blockquote className="italic text-neutral-700 border-l-4 border-primary pl-6">
              <p className="mb-4">
                "Their innovative approach to sustainable design demonstrates that environmental
                responsibility and stunning aesthetics can go hand in hand."
              </p>
              <footer className="text-sm">
                <strong>— Design Magazine</strong>, 2022
              </footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AwardsPage;