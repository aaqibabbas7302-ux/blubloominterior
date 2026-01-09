import React, { useEffect, useRef } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { useCursor } from '../context/CursorContext';
import { ArrowLeft, Calendar, Share2, Linkedin, Facebook, Twitter } from 'lucide-react';

interface NewsItem {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  image: string;
  category: string;
  content?: string;
}

const newsItems: NewsItem[] = [
  {
    id: 1,
    title: 'Blubloom Interiors Wins International Design Award',
    excerpt: 'Our Skyline Residences project has been recognized for excellence in sustainable residential design at this year&#39;s International Design Awards.',
    date: 'June 15, 2024',
    image: 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
    category: 'Awards',
    content: `
      <p>We are thrilled to announce that Blubloom Interiors has been honored with the prestigious Excellence in Sustainable Design award at this year&#39;s International Design Awards ceremony held in London.</p>
      
      <p>The award recognizes our Skyline Residences project, a groundbreaking residential development that pushes the boundaries of sustainable architecture while maintaining luxurious aesthetics and functionality.</p>
      
      <h3>Innovative Sustainable Features</h3>
      
      <p>Skyline Residences incorporates numerous innovative sustainable features, including:</p>
      
      <ul>
        <li>Passive solar design that reduces energy consumption by 40%</li>
        <li>Integrated photovoltaic panels that generate 60% of the building&#39;s energy needs</li>
        <li>Advanced water recycling system that reduces water usage by 75%</li>
        <li>Locally-sourced, low-carbon materials throughout the construction</li>
        <li>Living green walls and roof gardens that enhance biodiversity and improve air quality</li>
      </ul>
      
      <p>The judges were particularly impressed by how these sustainable elements were seamlessly integrated into a design that prioritizes resident comfort and aesthetic excellence.</p>
      
      <h3>A Team Achievement</h3>
      
      <p>"This award belongs to our entire team, who worked tirelessly to realize a vision of sustainability without compromise," said Alexandra Chen, Principal Architect and Founder of Blubloom Interiors. "We believe that environmentally responsible design doesn&#39;t have to sacrifice beauty or comfort, and Skyline Residences demonstrates that principle in action."</p>
      
      <p>The International Design Awards are among the most respected recognitions in the architecture and design industry, celebrating projects that demonstrate exceptional creativity, innovation, and technical excellence.</p>
      
      <p>This award adds to Blubloom Interiors&#39;s growing collection of honors, reinforcing our position as leaders in sustainable architectural design. We look forward to continuing to push the boundaries of what&#39;s possible in creating spaces that are both environmentally responsible and truly inspiring.</p>
    `
  },
  {
    id: 2,
    title: 'New Cultural Center Project Announced',
    excerpt: 'Blubloom Interiors has been selected to design the new Downtown Cultural Center, a landmark project that will revitalize the arts district.',
    date: 'May 28, 2024',
    image: 'https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
    category: 'Projects',
    content: `
      <p>Blubloom Interiors is proud to announce that we have been selected as the lead architectural firm for the design of the new Downtown Cultural Center, a transformative project set to become the centerpiece of the city&#39;s arts district revitalization.</p>
      
      <p>Following an international competition that attracted entries from over 50 renowned architecture firms, our design was unanimously chosen by the selection committee for its innovative approach, community integration, and respect for the historical context of the neighborhood.</p>
      
      <h3>A New Cultural Landmark</h3>
      
      <p>The Downtown Cultural Center will be a 120,000-square-foot multidisciplinary facility housing:</p>
      
      <ul>
        <li>A 600-seat main theater for performances and events</li>
        <li>Three flexible gallery spaces for visual arts exhibitions</li>
        <li>Education and workshop spaces for community programs</li>
        <li>A digital media lab and recording studio</li>
        <li>Public gathering spaces including a rooftop garden and café</li>
      </ul>
      
      <p>Our design concept, titled "Confluence," envisions the center as a meeting point where diverse art forms, communities, and ideas converge and flourish. The building&#39;s fluid form takes inspiration from the nearby river, with sweeping curves and transparent facades that invite the public to engage with the activities inside.</p>
      
      <h3>Sustainable and Community-Focused</h3>
      
      <p>In line with our commitment to sustainable design, the Downtown Cultural Center will target LEED Platinum certification through strategies including:</p>
      
      <ul>
        <li>Extensive use of renewable energy sources</li>
        <li>High-performance building envelope</li>
        <li>Natural ventilation and daylighting</li>
        <li>Water conservation and rainwater harvesting</li>
        <li>Use of local and sustainable materials</li>
      </ul>
      
      <p>Beyond its environmental considerations, the design emphasizes social sustainability through accessible public spaces, flexible programming areas, and integration with the surrounding neighborhood.</p>
      
      <p>"We&#39;re honored to have been entrusted with this important project," said Marcus Williams, Design Director at Blubloom Interiors. "The Downtown Cultural Center will not only be a home for the arts but also a catalyst for community engagement and urban regeneration. We&#39;ve designed it as a place where everyone belongs, where creativity can thrive, and where the city&#39;s cultural identity can be celebrated and strengthened."</p>
      
      <p>Construction is scheduled to begin in September 2024, with completion anticipated in early 2027. Blubloom Interiors will be collaborating with local engineering firm Structural Innovations and landscape architects Green Urban for this landmark project.</p>
    `
  },
  {
    id: 3,
    title: 'Sustainability in Modern Architecture: A Discussion',
    excerpt: 'Our principal architect Alexandra Chen shares insights on integrating sustainable practices in contemporary architectural design.',
    date: 'April 10, 2024',
    image: 'https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=750&w=1260',
    category: 'Articles',
    content: `
      <p>In an era where climate consciousness is increasingly influencing all aspects of design, architecture stands at a pivotal intersection of aesthetics, functionality, and environmental responsibility. Alexandra Chen, Principal Architect and Founder of Blubloom Interiors, recently shared her perspectives on integrating sustainability into modern architectural practice.</p>
      
      <h3>Beyond Green Buildings</h3>
      
      <p>"Sustainability in architecture has evolved far beyond simply reducing energy consumption or obtaining green certifications," explains Chen. "Today, it encompasses a holistic approach that considers the entire lifecycle of a building, its impact on occupants&#39; wellbeing, and its relationship with the surrounding community and ecosystem."</p>
      
      <p>This expanded definition of sustainable architecture is evident in Blubloom Interiors&#39;s recent projects, which incorporate innovative strategies that go beyond conventional green building practices:</p>
      
      <h3>Biophilic Design</h3>
      
      <p>Biophilic design – incorporating nature and natural elements into the built environment – has become a cornerstone of Blubloom Interiors' approach to sustainable architecture.</p>
      
      <p>"Humans have an innate connection to nature, and when we bring natural elements into our buildings, we not only create more aesthetically pleasing spaces but also environments that promote wellbeing and productivity," says Chen.</p>
      
            <p>This approach manifests in various ways across Blubloom Interiors' portfolio, from the living walls in the Azure Office Complex to the extensive use of natural materials and daylighting in the Skyline Residences. Research shows that biophilic elements can reduce stress, enhance creativity, and even accelerate healing in healthcare settings.</p>
      
      <h3>Circular Economy Principles</h3>
      
      <p>Another key aspect of Blubloom Interiors' sustainable approach involves embracing circular economy principles, which aim to eliminate waste and continually reuse resources.</p>
      
      <p>"We&#39;re moving away from the traditional linear model of take-make-dispose toward a circular approach where materials and buildings are designed for disassembly, reuse, and recycling," Chen explains. "This requires rethinking not just material selection but also how we detail and construct our buildings."</p>
      
      <p>The studio&#39;s recent adaptive reuse of a historic factory building exemplifies this approach, preserving the embodied carbon of the existing structure while giving it new life as a vibrant mixed-use development.</p>
      
      <h3>Social Sustainability</h3>
      
      <p>For Chen, true sustainability extends beyond environmental considerations to encompass social equity and community wellbeing.</p>
      
      <p>"A building can&#39;t be considered truly sustainable if it doesn&#39;t contribute positively to the community it serves," she asserts. "This means designing spaces that are accessible, inclusive, and responsive to local needs and contexts."</p>
      
      <p>Blubloom Interiors has implemented this philosophy in projects like the upcoming Downtown Cultural Center, which includes community programming spaces, affordable housing components, and public gathering areas that foster social interaction and cultural exchange.</p>
      
      <h3>Looking Forward</h3>
      
      <p>As the architecture profession continues to evolve, Chen believes that sustainability will become increasingly integrated into the fundamental practice of design rather than being treated as an optional add-on.</p>
      
      <p>"The most exciting developments are happening at the intersection of traditional architectural knowledge and emerging technologies," she notes. "From advanced materials science to artificial intelligence tools that can optimize building performance, we have unprecedented opportunities to create buildings that are not just less harmful but actively beneficial to both people and planet."</p>
      
      <p>For architects and clients alike, Chen&#39;s message is clear: sustainability is no longer a specialist niche but a fundamental aspect of good design that enhances rather than limits architectural expression and functionality.</p>
      
      <p>"The question isn&#39;t whether we can afford to build sustainably," she concludes, "but whether we can afford not to."</p>
    `
  }
];

const NewsDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const newsId = parseInt(id || '1', 10);
  const newsItem = newsItems.find(item => item.id === newsId);
  
  const articleRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const { setCursorType } = useCursor();

  useEffect(() => {
    if (!newsItem) {
      navigate('/news');
      return;
    }
    
    const article = articleRef.current;
    const header = headerRef.current;
    const content = contentRef.current;
    
    if (!article || !header || !content) return;
    
    // Animate article on load
    const tl = gsap.timeline();
    
    tl.fromTo(
      header.children,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out", stagger: 0.2 },
      0.5
    ).fromTo(
      content,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out" },
      1
    );
    
    return () => {
      tl.kill();
    };
  }, [newsItem, navigate]);

  if (!newsItem) return null;

  return (
    <article ref={articleRef} className="pt-32 pb-24">
      {/* Hero */}
      <div className="relative h-[50vh] overflow-hidden">
        <img 
          src={newsItem.image} 
          alt={newsItem.title} 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-30"></div>
      </div>
      
      <div className="container mx-auto px-8 md:px-16 lg:px-24">
        {/* Header */}
        <div ref={headerRef} className="max-w-3xl mx-auto -mt-24 relative z-10 bg-white p-8 shadow-lg">
          <div className="flex items-center text-primary mb-4">
            <span className="text-sm uppercase tracking-wider font-medium">{newsItem.category}</span>
            <span className="mx-3">•</span>
            <div className="flex items-center text-neutral-500 text-sm">
              <Calendar size={14} className="mr-1" />
              {newsItem.date}
            </div>
          </div>
          <h1 className="text-3xl md:text-4xl font-serif mb-6">{newsItem.title}</h1>
          <p className="text-xl text-neutral-700 leading-relaxed">{newsItem.excerpt}</p>
        </div>
        
        {/* Content */}
        <div ref={contentRef} className="max-w-3xl mx-auto mt-12">
          <div 
            className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:text-gray-900 prose-p:text-neutral-700 prose-p:leading-relaxed prose-li:text-neutral-700"
            dangerouslySetInnerHTML={{ __html: newsItem.content || '' }}
          />
          
          {/* Share */}
          <div className="mt-12 pt-8 border-t border-neutral-200">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center">
              <Link 
                to="/news" 
                className="inline-flex items-center text-primary hover:opacity-80 transition-opacity mb-4 sm:mb-0"
                onMouseEnter={() => setCursorType('hover')}
                onMouseLeave={() => setCursorType('default')}
              >
                <ArrowLeft size={20} className="mr-2" />
                <span>Back to News</span>
              </Link>
              
              <div className="flex items-center">
                <span className="text-neutral-500 mr-4 text-sm">Share:</span>
                <div className="flex space-x-3">
                  <a 
                    href="#" 
                    className="text-neutral-500 hover:text-primary transition-colors"
                    onMouseEnter={() => setCursorType('hover')}
                    onMouseLeave={() => setCursorType('default')}
                    aria-label="Share on LinkedIn"
                  >
                    <Linkedin size={18} />
                  </a>
                  <a 
                    href="#" 
                    className="text-neutral-500 hover:text-primary transition-colors"
                    onMouseEnter={() => setCursorType('hover')}
                    onMouseLeave={() => setCursorType('default')}
                    aria-label="Share on Facebook"
                  >
                    <Facebook size={18} />
                  </a>
                  <a 
                    href="#" 
                    className="text-neutral-500 hover:text-primary transition-colors"
                    onMouseEnter={() => setCursorType('hover')}
                    onMouseLeave={() => setCursorType('default')}
                    aria-label="Share on Twitter"
                  >
                    <Twitter size={18} />
                  </a>
                </div>
              </div>
            </div>
          </div>
          
          {/* Related Articles */}
          <div className="mt-20">
            <h2 className="text-2xl font-serif mb-8">Related Articles</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {newsItems
                .filter(item => item.id !== newsItem.id)
                .slice(0, 2)
                .map(item => (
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
                          className="w-full h-48 object-cover transition-transform duration-700 ease-out-expo hover:scale-110"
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
                        <h3 className="text-xl font-serif mb-3">{item.title}</h3>
                        <p className="text-neutral-700 line-clamp-2">{item.excerpt}</p>
                      </div>
                    </Link>
                  </article>
                ))
              }
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

export default NewsDetailPage;