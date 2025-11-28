import React from 'react';
import { ArrowRight, Download } from 'lucide-react';
import { SectionId } from '../types';
import { PORTFOLIO_BIO, PORTFOLIO_OWNER, PORTFOLIO_ROLE } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id={SectionId.HERO} className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-primary/20 blur-[120px] animate-pulse-slow"></div>
        <div className="absolute top-[40%] -right-[10%] w-[40%] h-[60%] rounded-full bg-secondary/20 blur-[120px] animate-pulse-slow" style={{ animationDelay: '1.5s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">
        
        <div className="animate-slide-up">
          <span className="inline-block py-1 px-3 rounded-full bg-slate-800/50 border border-slate-700 text-sm font-medium text-slate-300 mb-6 backdrop-blur-sm">
            Available for Freelance & Full-time
          </span>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6">
            Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-secondary">{PORTFOLIO_OWNER}</span>
          </h1>
          <h2 className="text-2xl md:text-4xl font-semibold text-slate-400 mb-8">
            {PORTFOLIO_ROLE}
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-slate-400 mb-10 leading-relaxed">
            {PORTFOLIO_BIO}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href={`#${SectionId.PROJECTS}`}
              className="group inline-flex items-center justify-center px-8 py-3 text-base font-medium text-white bg-primary hover:bg-indigo-600 rounded-full transition-all duration-300 shadow-lg shadow-indigo-500/25"
            >
              View My Work
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#resume" // Placeholder for resume link
              className="inline-flex items-center justify-center px-8 py-3 text-base font-medium text-slate-300 bg-slate-800/50 hover:bg-slate-800 border border-slate-700 hover:text-white rounded-full transition-all duration-300 backdrop-blur-sm"
            >
              Download Resume
              <Download className="ml-2 w-5 h-5" />
            </a>
          </div>
        </div>

      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-slate-500">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;