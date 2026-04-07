import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, MapPin, Mail, Linkedin, Twitter } from 'lucide-react';
import { PageView, NavItem } from '../types';
import { Button } from './Button';

interface LayoutProps {
  children: React.ReactNode;
  currentView: PageView;
  onNavigate: (view: PageView) => void;
}

const navItems: NavItem[] = [
  { label: 'Home', view: 'home' },
  { label: 'About', view: 'about' },
  { label: 'Services', view: 'services' },
  { label: 'Work', view: 'work' },
  { label: 'Insights', view: 'insights' },
];

export const Layout: React.FC<LayoutProps> = ({ children, currentView, onNavigate }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (view: PageView) => {
    onNavigate(view);
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Navigation */}
      <header 
        className={`fixed w-full z-50 transition-all duration-300 ${
          scrolled ? 'bg-brand-navy/95 backdrop-blur-sm shadow-lg py-3' : 'bg-brand-navy py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div 
              className="flex items-center cursor-pointer group" 
              onClick={() => handleNavClick('home')}
            >
              <div className="w-10 h-10 bg-brand-gold rounded-sm flex items-center justify-center text-white font-serif font-bold text-xl mr-3 group-hover:bg-white group-hover:text-brand-gold transition-colors">
                A
              </div>
              <span className="text-white font-serif text-2xl font-bold tracking-tight">
                Alrhazes<span className="text-brand-gold">.</span>
              </span>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex space-x-8 items-center">
              {navItems.map((item) => (
                <button
                  key={item.view}
                  onClick={() => handleNavClick(item.view)}
                  className={`text-sm font-medium transition-colors hover:text-brand-gold ${
                    currentView === item.view ? 'text-brand-gold' : 'text-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <Button 
                variant="primary" 
                onClick={() => handleNavClick('contact')}
                className="ml-4 py-2 px-4 text-sm"
              >
                Contact Us
              </Button>
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-white hover:text-brand-gold"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-brand-navy border-t border-slate-800 shadow-xl">
            <div className="px-4 py-6 space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.view}
                  onClick={() => handleNavClick(item.view)}
                  className={`block w-full text-left text-lg font-medium ${
                    currentView === item.view ? 'text-brand-gold' : 'text-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <Button 
                variant="primary" 
                onClick={() => handleNavClick('contact')}
                className="w-full mt-4"
              >
                Contact Us
              </Button>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow pt-20">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-brand-navy text-slate-300 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
              <span className="text-white font-serif text-2xl font-bold tracking-tight block mb-6">
                Alrhazes<span className="text-brand-gold">.</span>
              </span>
              <p className="max-w-md text-slate-400 mb-6 leading-relaxed">
                Helping organizations and founders design, validate, and scale AI-driven startups and systems. Bridging Strategy and Execution across Saudi Arabia and Bangladesh.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-slate-400 hover:text-white transition-colors"><Linkedin size={20} /></a>
                <a href="#" className="text-slate-400 hover:text-white transition-colors"><Twitter size={20} /></a>
              </div>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">Offices</h4>
              <ul className="space-y-4 text-sm">
                <li className="flex items-start">
                  <MapPin size={16} className="mr-3 mt-1 text-brand-gold flex-shrink-0" />
                  <span>
                    <strong className="text-white block">Riyadh, Saudi Arabia</strong>
                    Olaya District, Vision Tower
                  </span>
                </li>
                <li className="flex items-start">
                  <MapPin size={16} className="mr-3 mt-1 text-brand-teal flex-shrink-0" />
                  <span>
                    <strong className="text-white block">Dhaka, Bangladesh</strong>
                    Gulshan 2, Tech Park
                  </span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">Quick Links</h4>
              <ul className="space-y-3 text-sm">
                <li><button onClick={() => onNavigate('services')} className="hover:text-brand-gold">Startup Studio</button></li>
                <li><button onClick={() => onNavigate('services')} className="hover:text-brand-gold">Enterprise AI</button></li>
                <li><button onClick={() => onNavigate('about')} className="hover:text-brand-gold">Saudi-Bangladesh Advantage</button></li>
                <li><button onClick={() => onNavigate('work')} className="hover:text-brand-gold">Case Studies</button></li>
                <li><button onClick={() => onNavigate('contact')} className="hover:text-brand-gold">Book a Consultation</button></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
            <p>&copy; {new Date().getFullYear()} Alrhazes Limited. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-slate-300">Privacy Policy</a>
              <a href="#" className="hover:text-slate-300">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};