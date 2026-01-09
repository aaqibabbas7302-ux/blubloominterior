import React, { useRef, useState, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useCursor } from '../context/CursorContext';
import ThreeBackground from '../components/three/ThreeBackground';
import { Send, MapPin, Phone, Mail } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const ContactUsPage: React.FC = () => {
  const { setCursorType } = useCursor();
  const formRef = useRef<HTMLFormElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const contactInfoRef = useRef<HTMLDivElement>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  useEffect(() => {
    // Animation for header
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
        }
      );
    }
    
    // Animation for form and contact info
    if (formRef.current && contactInfoRef.current) {
      gsap.fromTo(
        [formRef.current, contactInfoRef.current],
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.3,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: formRef.current,
            start: "top 80%",
          }
        }
      );
    }
    
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill());
    };
  }, []);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // In a real application, you would send the form data to a server here
    console.log('Form submitted:', formData);
    
    // Simulate successful submission
    setIsSubmitted(true);
    
    // Reset form
    setFormData({
      name: '',
      email: '',
      subject: '',
      message: ''
    });
  };
  
  return (
    <div className="min-h-screen bg-neutral-900">
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center overflow-hidden">
        <ThreeBackground color="#0a1019" enablePostProcessing={false} />
        
        <div 
          ref={headerRef} 
          className="container mx-auto px-6 py-24 relative z-10 text-center"
        >
          <h1 className="mb-8">Get In Touch</h1>
          <p className="text-xl max-w-2xl mx-auto">
            We would love to hear from you. Whether you have a project in mind or 
            just want to learn more about our services, our team is ready to help.
          </p>
        </div>
      </section>
      
      {/* Contact Form and Info */}
      <section className="container mx-auto px-6 py-20">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Contact Form */}
          <div className="flex-1">
            {isSubmitted ? (
              <div className="glass-effect p-8 text-center">
                <h2 className="text-2xl mb-4">Thank You!</h2>
                <p className="mb-6">
                  Your message has been received. We'll get back to you shortly.
                </p>
                <button
                  className="button-primary"
                  onClick={() => setIsSubmitted(false)}
                  onMouseEnter={() => setCursorType('hover')}
                  onMouseLeave={() => setCursorType('default')}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form 
                ref={formRef} 
                onSubmit={handleSubmit} 
                className="glass-effect p-8"
              >
                <h2 className="text-2xl mb-6">Send Us a Message</h2>
                
                <div className="mb-4">
                  <label htmlFor="name" className="block text-sm mb-2">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full p-3 bg-neutral-800 border border-neutral-700 rounded-md text-white"
                    onFocus={() => setCursorType('input')}
                    onBlur={() => setCursorType('default')}
                  />
                </div>
                
                <div className="mb-4">
                  <label htmlFor="email" className="block text-sm mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full p-3 bg-neutral-800 border border-neutral-700 rounded-md text-white"
                    onFocus={() => setCursorType('input')}
                    onBlur={() => setCursorType('default')}
                  />
                </div>
                
                <div className="mb-4">
                  <label htmlFor="subject" className="block text-sm mb-2">Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full p-3 bg-neutral-800 border border-neutral-700 rounded-md text-white"
                    onFocus={() => setCursorType('input')}
                    onBlur={() => setCursorType('default')}
                  />
                </div>
                
                <div className="mb-6">
                  <label htmlFor="message" className="block text-sm mb-2">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full p-3 bg-neutral-800 border border-neutral-700 rounded-md text-white"
                    onFocus={() => setCursorType('input')}
                    onBlur={() => setCursorType('default')}
                  />
                </div>
                
                <button
                  type="submit"
                  className="button-primary flex items-center"
                  onMouseEnter={() => setCursorType('hover')}
                  onMouseLeave={() => setCursorType('default')}
                >
                  <Send className="mr-2" size={16} />
                  Send Message
                </button>
              </form>
            )}
          </div>
          
          {/* Contact Info */}
          <div 
            ref={contactInfoRef} 
            className="flex-1"
          >
            <div className="glass-effect p-8 mb-8">
              <h2 className="text-2xl mb-6">Contact Information</h2>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <MapPin className="text-primary mr-4 mt-1" />
                  <div>
                    <h3 className="text-xl mb-2">Address</h3>
                    <p className="text-neutral-300">
                      123 Design Avenue<br />
                      New York, NY 10001<br />
                      United States
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Phone className="text-primary mr-4 mt-1" />
                  <div>
                    <h3 className="text-xl mb-2">Phone</h3>
                    <p className="text-neutral-300">
                      <a 
                        href="tel:+12125551234" 
                        className="hover:text-primary transition-colors"
                        onMouseEnter={() => setCursorType('hover')}
                        onMouseLeave={() => setCursorType('default')}
                      >
                        +1 (212) 555-1234
                      </a>
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Mail className="text-primary mr-4 mt-1" />
                  <div>
                    <h3 className="text-xl mb-2">Email</h3>
                    <p className="text-neutral-300">
                      <a 
                        href="mailto:info@blubloominteriors.com" 
                        className="hover:text-primary transition-colors"
                        onMouseEnter={() => setCursorType('hover')}
                        onMouseLeave={() => setCursorType('default')}
                      >
                        info@blubloominteriors.com
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="glass-effect p-8">
              <h2 className="text-2xl mb-6">Office Hours</h2>
              <ul className="space-y-2">
                <li className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span>9:00 AM - 6:00 PM</span>
                </li>
                <li className="flex justify-between">
                  <span>Saturday</span>
                  <span>10:00 AM - 4:00 PM</span>
                </li>
                <li className="flex justify-between">
                  <span>Sunday</span>
                  <span>Closed</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      
      {/* Map */}
      <section className="mb-20">
        <div className="h-96 w-full bg-neutral-800 relative">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.9663095343403!2d-74.00425872416062!3d40.74076937932839!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259bf5c1654f3%3A0xc80f9cfce5383d5d!2sFlatiron%20Building!5e0!3m2!1sen!2sus!4v1682457663422!5m2!1sen!2sus" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Blubloom Interiors Location"
          />
        </div>
      </section>
    </div>
  );
};

export default ContactUsPage; 