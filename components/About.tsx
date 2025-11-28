import React from 'react';
import { Briefcase, Calendar } from 'lucide-react';
import { SectionId } from '../types';
import { EXPERIENCES } from '../constants';

const About: React.FC = () => {
  return (
    <section id={SectionId.ABOUT} className="py-24 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">About Me</h2>
          <div className="h-1 w-20 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Bio Side */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-white">My Journey</h3>
            <p className="text-slate-400 leading-relaxed">
              I started my coding journey back in college when I discovered the magic of turning lines of code into functional applications. 
              Since then, I've worked with startups and established companies to build scalable web solutions.
            </p>
            <p className="text-slate-400 leading-relaxed">
              I'm a strong advocate for clean code, automated testing, and user-centric design. When I'm not coding, you can find me hiking, reading sci-fi novels, or experimenting with new AI tools.
            </p>
            
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700">
                <span className="block text-3xl font-bold text-primary mb-1">8+</span>
                <span className="text-sm text-slate-400">Years Experience</span>
              </div>
              <div className="p-4 bg-slate-800/50 rounded-xl border border-slate-700">
                <span className="block text-3xl font-bold text-secondary mb-1">50+</span>
                <span className="text-sm text-slate-400">Projects Completed</span>
              </div>
            </div>
          </div>

          {/* Timeline Side */}
          <div className="relative">
             {/* Vertical line */}
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-slate-800"></div>

            <div className="space-y-8 pl-12">
              {EXPERIENCES.map((exp, index) => (
                <div key={exp.id} className="relative group">
                  {/* Dot */}
                  <div className="absolute -left-[54px] top-1 p-2 bg-slate-900 border-2 border-primary rounded-full z-10 group-hover:scale-110 transition-transform duration-300">
                    <Briefcase size={16} className="text-primary" />
                  </div>
                  
                  <div className="bg-slate-800/30 p-6 rounded-xl border border-slate-700/50 hover:border-primary/50 transition-colors duration-300">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                      <h4 className="text-lg font-bold text-white">{exp.role}</h4>
                      <span className="flex items-center text-sm text-slate-400 mt-1 sm:mt-0">
                        <Calendar size={14} className="mr-1.5" />
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-primary font-medium mb-3">{exp.company}</p>
                    <ul className="list-disc list-inside space-y-1 text-slate-400 text-sm">
                      {exp.description.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;