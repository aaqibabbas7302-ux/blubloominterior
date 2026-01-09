import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { useCursor } from '../context/CursorContext';
import { Linkedin, Mail } from 'lucide-react';

interface TeamMember {
  id: number;
  name: string;
  title: string;
  image: string;
  bio: string;
  email: string;
  linkedin?: string;
}

const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: 'Alexandra Chen',
    title: 'Principal Architect & Founder',
    image: 'https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
    bio: 'Alexandra has over 20 years of experience in architectural design and has led numerous award-winning projects. She founded Blubloom Interiors with a vision to create spaces that inspire and transform.',
    email: 'alexandra@blubloominteriors.com',
    linkedin: 'https://linkedin.com/in/alexandra-chen'
  },
  {
    id: 2,
    name: 'Marcus Williams',
    title: 'Design Director',
    image: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
    bio: 'With a background in both architecture and industrial design, Marcus brings a unique perspective to every project. He leads our creative team with a focus on innovation and sustainability.',
    email: 'marcus@blubloominteriors.com',
    linkedin: 'https://linkedin.com/in/marcus-williams'
  },
  {
    id: 3,
    name: 'Sarah Johnson',
    title: 'Interior Design Lead',
    image: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
    bio: 'Sarah specializes in creating harmonious interior spaces that balance aesthetics with functionality. Her work has been featured in numerous design publications.',
    email: 'sarah@blubloominteriors.com',
    linkedin: 'https://linkedin.com/in/sarah-johnson'
  },
  {
    id: 4,
    name: 'David Rodriguez',
    title: 'Technical Director',
    image: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
    bio: 'David oversees the technical aspects of our projects, ensuring that innovative designs are executed with precision. He has extensive experience in sustainable building technologies.',
    email: 'david@blubloominteriors.com'
  },
  {
    id: 5,
    name: 'Emma Thompson',
    title: 'Project Manager',
    image: 'https://images.pexels.com/photos/1181695/pexels-photo-1181695.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
    bio: 'Emma coordinates our complex projects from concept to completion, ensuring they are delivered on time and exceed client expectations.',
    email: 'emma@blubloominteriors.com',
    linkedin: 'https://linkedin.com/in/emma-thompson'
  },
  {
    id: 6,
    name: 'James Wilson',
    title: 'Sustainability Consultant',
    image: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
    bio: 'James brings expertise in sustainable design strategies and green building certifications, helping us minimize environmental impact in all our projects.',
    email: 'james@blubloominteriors.com'
  },
  {
    id: 7,
    name: 'Olivia Nakamura',
    title: 'Visualization Specialist',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
    bio: 'Olivia creates stunning 3D visualizations and animations that help clients experience their spaces before construction begins.',
    email: 'olivia@blubloominteriors.com',
    linkedin: 'https://linkedin.com/in/olivia-nakamura'
  },
  {
    id: 8,
    name: 'Michael Chang',
    title: 'Urban Design Lead',
    image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
    bio: 'Michael focuses on larger scale urban projects and masterplanning, with a particular interest in creating vibrant, sustainable communities.',
    email: 'michael@blubloominteriors.com'
  }
];

const TeamPage: React.FC = () => {
  const [activeCard, setActiveCard] = useState<number | null>(null);
  
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const teamGridRef = useRef<HTMLDivElement>(null);
  const { setCursorType } = useCursor();

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const teamGrid = teamGridRef.current;
    
    if (!section || !title || !teamGrid) return;
    
    // Animate section on load
    const tl = gsap.timeline();
    
    tl.fromTo(
      title.children,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out", stagger: 0.2 },
      0.5
    ).fromTo(
      teamGrid.children,
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", stagger: 0.1 },
      1
    );
    
    return () => {
      tl.kill();
    };
  }, []);

  const handleMouseEnter = (id: number) => {
    setCursorType('hover');
    setActiveCard(id);
  };

  const handleMouseLeave = () => {
    setCursorType('default');
    setActiveCard(null);
  };

  return (
    <section ref={sectionRef} className="pt-32 pb-24 px-8 md:px-16 lg:px-24">
      <div className="container mx-auto">
        <div ref={titleRef} className="text-center mb-20">
          <h1 className="mb-6">Our Team</h1>
          <p className="max-w-2xl mx-auto text-lg text-neutral-700">
            Meet the talented architects, designers, and specialists who bring our projects to life.
            Our diverse team combines creativity with technical expertise to deliver exceptional results.
          </p>
        </div>
        
        <div 
          ref={teamGridRef} 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {teamMembers.map(member => (
            <div 
              key={member.id} 
              className="team-card h-96"
              onMouseEnter={() => handleMouseEnter(member.id)}
              onMouseLeave={handleMouseLeave}
            >
              <div className="team-card-front bg-neutral-100">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover"
                />
                <div className={`absolute inset-0 bg-black transition-opacity duration-300 ${
                  activeCard === member.id ? 'bg-opacity-40' : 'bg-opacity-20'
                }`}>
                  <div className="absolute bottom-0 left-0 w-full p-6 text-white">
                    <h3 className="text-xl font-serif mb-1">{member.name}</h3>
                    <p className="text-sm opacity-80">{member.title}</p>
                  </div>
                </div>
              </div>
              
              <div className="team-card-back bg-neutral-100 p-6 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl font-serif mb-2">{member.name}</h3>
                  <p className="text-sm text-primary mb-4">{member.title}</p>
                  <p className="text-neutral-700 text-sm mb-4">{member.bio}</p>
                </div>
                <div className="flex space-x-3">
                  <a 
                    href={`mailto:${member.email}`} 
                    className="p-2 bg-neutral-200 text-primary rounded-full hover:bg-primary hover:text-white transition-colors"
                    aria-label={`Email ${member.name}`}
                  >
                    <Mail size={18} />
                  </a>
                  {member.linkedin && (
                    <a 
                      href={member.linkedin} 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-neutral-200 text-primary rounded-full hover:bg-primary hover:text-white transition-colors"
                      aria-label={`${member.name}'s LinkedIn`}
                    >
                      <Linkedin size={18} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamPage;