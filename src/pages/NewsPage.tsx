import React, { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { useCursor } from '../context/CursorContext';
import { ArrowRight, Calendar } from 'lucide-react';

interface NewsItem {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  image: string;
  category: string;
}

const newsItems: NewsItem[] = [
  {
    id: 1,
    title: 'Blubloom Interiors Wins International Design Award',
    excerpt: 'Our Skyline Residences project has been recognized for excellence in sustainable residential design at this year&#39;s International Design Awards.',
    date: 'June 15, 2024',
    image: 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
    category: 'Awards'
  },
  {
    id: 2,
    title: 'New Cultural Center Project Announced',
    excerpt: 'Blubloom Interiors has been selected to design the new Downtown Cultural Center, a landmark project that will revitalize the arts district.',
    date: 'May 28, 2024',
    image: 'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
    category: 'Projects'
  },
  {
    id: 3,
    title: 'Sustainability in Modern Architecture: A Discussion',
    excerpt: 'Our principal architect Alexandra Chen shares insights on integrating sustainable practices in contemporary architectural design.',
    date: 'April 10, 2024',
    image: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
    category: 'Articles'
  },
  {
    id: 4,
    title: 'Emerald Gardens Hotel Opens to the Public',
    excerpt: 'Our latest hospitality project, the Emerald Gardens Hotel, has officially opened its doors, showcasing innovative design and luxury amenities.',
    date: 'March 22, 2024',
    image: 'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
    category: 'Projects'
  },
  {
    id: 5,
    title: 'Blubloom Interiors Expands Team with New Design Director',
    excerpt: 'We&#39;re pleased to welcome Marcus Williams as our new Design Director, bringing his extensive experience in commercial and cultural projects.',
    date: 'February 15, 2024',
    image: 'https://images.pexels.com/photos/1170412/pexels-photo-1170412.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
    category: 'Studio News'
  },
  {
    id: 6,
    title: 'The Future of Urban Living: Panel Discussion',
    excerpt: 'Join us for a virtual panel discussion on how architectural design can address the challenges of urban density and community building.',
    date: 'January 30, 2024',
    image: 'https://images.pexels.com/photos/2041627/pexels-photo-2041627.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
    category: 'Events'
  }
];

const NewsPage: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const newsGridRef = useRef<HTMLDivElement>(null);
  const { setCursorType } = useCursor();

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const newsGrid = newsGridRef.current;
    
    if (!section || !title || !newsGrid) return;
    
    // Animate section title
    gsap.fromTo(
      title.children,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out", stagger: 0.2 }
    );
    
    // Animate news items
    gsap.fromTo(
      newsGrid.children,
      { y: 100, opacity: 0 },
      { 
        y: 0, 
        opacity: 1, 
        duration: 0.8, 
        stagger: 0.1, 
        ease: "power3.out",
        delay: 0.5
      }
    );
    
    return () => {
      gsap.killTweensOf([title.children, newsGrid.children]);
    };
  }, []);

  return (
    <section ref={sectionRef} className="pt-32 pb-24 px-8 md:px-16 lg:px-24">
      <div className="container mx-auto">
        <div ref={titleRef} className="text-center mb-20">
          <h1 className="mb-6">News & Updates</h1>
          <p className="max-w-2xl mx-auto text-lg text-neutral-700">
            Stay informed about our latest projects, awards, events, and insights on architecture and design.
          </p>
        </div>
        
        <div ref={newsGridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsItems.map(item => (
            <article 
              key={item.id} 
              className="bg-white shadow-sm hover:shadow-md transition-shadow duration-300"
              onMouseEnter={() => setCursorType('hover')}
              onMouseLeave={() => setCursorType('default')}
            >
              <Link to={`/news/${item.id}`}>
                <div className="overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-56 object-cover transition-transform duration-700 ease-out-expo hover:scale-110"
                  />
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-xs font-medium uppercase tracking-wider text-primary">{item.category}</span>
                    <div className="flex items-center text-neutral-500 text-sm">
                      <Calendar size={14} className="mr-1" />
                      {item.date}
                    </div>
                  </div>
                  <h2 className="text-xl font-serif mb-3">{item.title}</h2>
                  <p className="text-neutral-700 mb-4">{item.excerpt}</p>
                  <div className="flex items-center text-primary">
                    <span className="mr-2">Read More</span>
                    <ArrowRight size={16} />
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsPage;