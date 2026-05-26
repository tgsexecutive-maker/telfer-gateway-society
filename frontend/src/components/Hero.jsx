import React from 'react';
import { Button } from './ui/button';
import { ArrowRight, Calendar, Users } from 'lucide-react';

export const Hero = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-20 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-white to-red-50/30"></div>
      <div className="absolute top-20 right-0 w-96 h-96 bg-[#8B1538]/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>

      <div className="relative max-w-7xl mx-auto">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/80 backdrop-blur-sm border border-[#8B1538]/20 shadow-sm mb-8 animate-fade-in">
            <span className="text-[#8B1538] font-semibold text-sm">University of Ottawa • Telfer School of Management</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900 mb-6 leading-tight">
            Business Skills Are
            <br />
            <span className="text-[#8B1538]">Needed Everywhere</span>
          </h1>

          {/* Subheading */}
          <p className="text-xl sm:text-2xl text-slate-600 mb-8 max-w-4xl mx-auto leading-relaxed">
            Most Telfer clubs point you toward consulting, accounting, and finance firms. 
            <span className="font-semibold text-slate-800"> TGS closes that gap</span>, 
            bringing you face-to-face with industries and recruiters you never knew were looking for you.
          </p>

          {/* Sub-description */}
          <p className="text-lg text-slate-500 mb-12 max-w-3xl mx-auto">
            Engineering firms. Tech companies. Government agencies. Law firms. Biomedical companies. 
            Your business degree opens more doors than you think.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <Button
              onClick={() => scrollToSection('events')}
              size="lg"
              className="bg-[#8B1538] hover:bg-[#6B1028] text-white px-8 py-6 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 group"
            >
              <Calendar className="mr-2 h-5 w-5" />
              Attend Next Event
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              onClick={() => scrollToSection('contact')}
              size="lg"
              variant="outline"
              className="border-2 border-[#8B1538] text-[#8B1538] hover:bg-[#8B1538] hover:text-white px-8 py-6 text-lg font-semibold transition-all duration-300 transform hover:scale-105 group"
            >
              <Users className="mr-2 h-5 w-5" />
              Get Involved
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-[#8B1538] mb-2">15+</div>
              <div className="text-sm sm:text-base text-slate-600">Cross-Faculty Events</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-[#8B1538] mb-2">30+</div>
              <div className="text-sm sm:text-base text-slate-600">Industry Partners</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-[#8B1538] mb-2">200+</div>
              <div className="text-sm sm:text-base text-slate-600">Active Members</div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-bold text-[#8B1538] mb-2">500+</div>
              <div className="text-sm sm:text-base text-slate-600">Career Connections</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
