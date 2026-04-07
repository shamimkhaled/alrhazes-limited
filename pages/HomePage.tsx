import React from 'react';
import { Button } from '../components/Button';
import { ArrowRight, Brain, Rocket, TrendingUp, Shield, Globe, Users } from 'lucide-react';
import { PageView } from '../types';

interface HomePageProps {
  onNavigate: (view: PageView) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-brand-navy pt-20 pb-32 overflow-hidden">
        {/* Abstract Background Decoration */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-brand-gold/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-brand-teal/10 rounded-full blur-3xl"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-tight mb-6">
              Designing intelligent startups and AI systems that <span className="text-brand-gold italic">actually work.</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl font-light">
              Saudi-Bangladesh based AI & startup experts helping founders, enterprises, and governments turn ideas into scalable systems.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button onClick={() => onNavigate('contact')} variant="primary" className="text-lg px-8">
                Talk to an Expert <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button onClick={() => onNavigate('work')} variant="outline" className="text-white border-white hover:bg-white hover:text-brand-navy text-lg px-8">
                Explore Our Work
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-serif font-bold text-brand-navy mb-4">Core Capabilities</h2>
            <p className="text-slate-600">Bridging the gap between high-level strategy and technical execution.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Strategy */}
            <div className="group p-8 border border-slate-100 rounded-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 bg-slate-50">
              <div className="w-14 h-14 bg-brand-navy rounded-lg flex items-center justify-center text-white mb-6 group-hover:bg-brand-gold transition-colors">
                <Brain size={28} />
              </div>
              <h3 className="text-xl font-bold text-brand-navy mb-3">AI Strategy & Systems</h3>
              <p className="text-slate-600 mb-4 leading-relaxed">
                Data, automation, and decision intelligence. We design compliance-aware AI roadmaps for enterprise scale.
              </p>
              <button onClick={() => onNavigate('services')} className="text-brand-gold font-medium flex items-center hover:text-amber-700">
                Learn more <ArrowRight size={16} className="ml-1" />
              </button>
            </div>

            {/* Build */}
            <div className="group p-8 border border-slate-100 rounded-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 bg-slate-50">
              <div className="w-14 h-14 bg-brand-navy rounded-lg flex items-center justify-center text-white mb-6 group-hover:bg-brand-gold transition-colors">
                <Rocket size={28} />
              </div>
              <h3 className="text-xl font-bold text-brand-navy mb-3">Startup Studio</h3>
              <p className="text-slate-600 mb-4 leading-relaxed">
                Idea validation, MVP strategy, and product architecture. We turn founders' visions into market-ready products.
              </p>
              <button onClick={() => onNavigate('services')} className="text-brand-gold font-medium flex items-center hover:text-amber-700">
                See the process <ArrowRight size={16} className="ml-1" />
              </button>
            </div>

            {/* Scale */}
            <div className="group p-8 border border-slate-100 rounded-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 bg-slate-50">
              <div className="w-14 h-14 bg-brand-navy rounded-lg flex items-center justify-center text-white mb-6 group-hover:bg-brand-gold transition-colors">
                <TrendingUp size={28} />
              </div>
              <h3 className="text-xl font-bold text-brand-navy mb-3">Growth & Scale</h3>
              <p className="text-slate-600 mb-4 leading-relaxed">
                Monetization models, regional expansion, and operational scaling between GCC and South Asia.
              </p>
              <button onClick={() => onNavigate('services')} className="text-brand-gold font-medium flex items-center hover:text-amber-700">
                Scale now <ArrowRight size={16} className="ml-1" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Regional Advantage Teaser */}
      <section className="py-24 bg-brand-navy text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <div className="inline-block px-4 py-1 rounded-full bg-brand-gold/20 text-brand-gold text-sm font-semibold mb-6">
                The Competitive Edge
              </div>
              <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">
                Gulf Governance. <br />
                South Asian Execution.
              </h2>
              <p className="text-slate-300 text-lg mb-8 leading-relaxed">
                We combine the Vision 2030 ambition and capital scale of Saudi Arabia with the engineering depth and speed of Bangladesh.
              </p>
              <div className="flex flex-col space-y-4">
                <div className="flex items-start">
                  <Shield className="text-brand-teal mr-4 mt-1" />
                  <div>
                    <h4 className="font-bold text-white">Trusted Compliance</h4>
                    <p className="text-sm text-slate-400">Enterprise-grade governance standards aligned with GCC regulations.</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Users className="text-brand-gold mr-4 mt-1" />
                  <div>
                    <h4 className="font-bold text-white">Talent Density</h4>
                    <p className="text-sm text-slate-400">Access to top-tier engineering talent for rapid deployment.</p>
                  </div>
                </div>
              </div>
              <Button onClick={() => onNavigate('about')} variant="primary" className="mt-10">
                Understand the Advantage
              </Button>
            </div>
            
            {/* Visual Abstract Map Representation */}
            <div className="lg:w-1/2 w-full">
              <div className="bg-white/5 backdrop-blur-md rounded-2xl p-8 border border-white/10 relative">
                 <div className="flex justify-between items-center mb-8 relative">
                    <div className="text-center">
                        <div className="w-16 h-16 rounded-full bg-brand-gold flex items-center justify-center text-white font-bold text-xl mx-auto mb-2 shadow-lg shadow-brand-gold/30">KSA</div>
                        <div className="text-sm font-medium">Vision & Strategy</div>
                    </div>
                    
                    <div className="flex-grow h-px bg-gradient-to-r from-brand-gold to-brand-teal mx-4 relative">
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-brand-navy border border-slate-600 rounded-full flex items-center justify-center">
                            <Globe size={16} className="text-slate-300"/>
                        </div>
                    </div>

                    <div className="text-center">
                        <div className="w-16 h-16 rounded-full bg-brand-teal flex items-center justify-center text-white font-bold text-xl mx-auto mb-2 shadow-lg shadow-brand-teal/30">BD</div>
                        <div className="text-sm font-medium">Build & Scale</div>
                    </div>
                 </div>
                 <div className="space-y-3">
                    <div className="bg-white/5 p-4 rounded text-sm text-slate-300 flex justify-between">
                        <span>Cost Efficiency</span>
                        <span className="text-brand-teal font-bold">Optimized</span>
                    </div>
                    <div className="bg-white/5 p-4 rounded text-sm text-slate-300 flex justify-between">
                        <span>Development Speed</span>
                        <span className="text-brand-teal font-bold">Accelerated</span>
                    </div>
                    <div className="bg-white/5 p-4 rounded text-sm text-slate-300 flex justify-between">
                        <span>Enterprise Governance</span>
                        <span className="text-brand-gold font-bold">Assured</span>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries CTA */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-serif font-bold text-brand-navy mb-8">Industries We Serve</h2>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {['Government', 'Healthcare', 'Fintech', 'RegTech', 'Education', 'Telecom'].map((tag) => (
              <span key={tag} className="px-6 py-3 bg-white border border-slate-200 rounded-full text-brand-charcoal font-medium shadow-sm">
                {tag}
              </span>
            ))}
          </div>
          <p className="text-slate-600 max-w-2xl mx-auto mb-10">
            We don't just advise; we build. From government innovation programs to private sector digital transformation.
          </p>
          <Button onClick={() => onNavigate('work')} variant="secondary">View Selected Work</Button>
        </div>
      </section>
    </>
  );
};