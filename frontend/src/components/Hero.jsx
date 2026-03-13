import React from 'react';
import { Github, Linkedin, Mail, ExternalLink } from 'lucide-react';
import { Button } from './ui/button';
import { personalInfo } from '../data/mock';

const Hero = () => {
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-[#0A0A0B]">
      {/* Animated Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#27272A_1px,transparent_1px),linear-gradient(to_bottom,#27272A_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)] opacity-20"></div>
      
      {/* Gradient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#3B82F6]/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#10B981]/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
        <div className="text-center space-y-8">
          {/* Introduction */}
          <div className="space-y-4">
            <p className="text-[#3B82F6] text-sm sm:text-base font-mono tracking-wider animate-fade-in">
              Hi, I'm
            </p>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white tracking-tight animate-slide-up">
              {personalInfo.name}
            </h1>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#9CA3AF] animate-slide-up" style={{ animationDelay: '0.1s' }}>
              {personalInfo.title}
            </h2>
          </div>

          {/* Bio */}
          <p className="max-w-2xl mx-auto text-[#9CA3AF] text-base sm:text-lg leading-relaxed animate-slide-up" style={{ animationDelay: '0.2s' }}>
            {personalInfo.bio}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <Button
              onClick={() => scrollToSection('projects')}
              size="lg"
              className="bg-[#3B82F6] hover:bg-[#2563EB] text-white border-0 px-8 transition-all hover:scale-105"
            >
              View My Work
            </Button>
            <Button
              onClick={() => scrollToSection('contact')}
              size="lg"
              variant="outline"
              className="border-[#3B82F6] text-[#3B82F6] hover:bg-[#3B82F6] hover:text-white transition-all hover:scale-105"
            >
              Get In Touch
            </Button>
          </div>

          {/* Social Links */}
          <div className="flex items-center justify-center gap-6 pt-8 animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#9CA3AF] hover:text-[#3B82F6] transition-all hover:scale-110"
              aria-label="GitHub"
            >
              <Github size={24} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#9CA3AF] hover:text-[#3B82F6] transition-all hover:scale-110"
              aria-label="LinkedIn"
            >
              <Linkedin size={24} />
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="text-[#9CA3AF] hover:text-[#3B82F6] transition-all hover:scale-110"
              aria-label="Email"
            >
              <Mail size={24} />
            </a>
            <a
              href={personalInfo.leetcode}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#9CA3AF] hover:text-[#3B82F6] transition-all hover:scale-110"
              aria-label="LeetCode"
            >
              <ExternalLink size={24} />
            </a>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-[#3B82F6] rounded-full flex items-start justify-center p-2">
              <div className="w-1 h-3 bg-[#3B82F6] rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
