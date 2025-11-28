import React from 'react';
import { Github, Linkedin, Twitter } from 'lucide-react';
import { PORTFOLIO_OWNER, SOCIAL_LINKS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 py-12 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          
          <div className="mb-6 md:mb-0">
            <span className="text-xl font-bold tracking-wider text-slate-200">
              ALEX.DEV
            </span>
            <p className="text-slate-500 text-sm mt-2">
              © {new Date().getFullYear()} {PORTFOLIO_OWNER}. All rights reserved.
            </p>
          </div>

          <div className="flex space-x-6">
            <a href={SOCIAL_LINKS.github} className="text-slate-500 hover:text-white transition-colors">
              <Github size={20} />
            </a>
            <a href={SOCIAL_LINKS.linkedin} className="text-slate-500 hover:text-white transition-colors">
              <Linkedin size={20} />
            </a>
            <a href={SOCIAL_LINKS.twitter} className="text-slate-500 hover:text-white transition-colors">
              <Twitter size={20} />
            </a>
          </div>
          
        </div>
      </div>
    </footer>
  );
};

export default Footer;