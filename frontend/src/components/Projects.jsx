import React, { useState } from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Github, ExternalLink } from 'lucide-react';
import { projects } from '../data/mock';

const Projects = () => {
  const [filter, setFilter] = useState('all');

  const allTechs = [...new Set(projects.flatMap(p => p.technologies))];
  const topTechs = ['All', 'React.js', 'Node.js', 'MongoDB', 'Socket.io'];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.technologies.includes(filter));

  return (
    <section id="projects" className="py-20 bg-[#0A0A0B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          {/* Section Header */}
          <div className="text-center space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Featured <span className="text-[#3B82F6]">Projects</span>
            </h2>
            <p className="text-[#9CA3AF] max-w-2xl mx-auto">
              Showcasing my work in full-stack development and real-time applications
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3">
            {topTechs.map((tech) => (
              <Button
                key={tech}
                onClick={() => setFilter(tech === 'All' ? 'all' : tech)}
                variant="outline"
                size="sm"
                className={`border-[#27272A] transition-all ${
                  (filter === 'all' && tech === 'All') || filter === tech
                    ? 'bg-[#3B82F6] text-white border-[#3B82F6]'
                    : 'text-[#9CA3AF] hover:text-white hover:border-[#3B82F6]'
                }`}
              >
                {tech}
              </Button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {filteredProjects.map((project) => (
              <Card
                key={project.id}
                className="bg-[#121214] border-[#27272A] overflow-hidden hover:border-[#3B82F6] transition-all hover:scale-105 group"
              >
                {/* Project Image */}
                <div className="relative h-48 overflow-hidden bg-[#1A1A1D]">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    onError={(e) => {
                      e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="200"%3E%3Crect fill="%231A1A1D" width="400" height="200"/%3E%3Ctext fill="%239CA3AF" font-family="monospace" font-size="14" x="50%25" y="50%25" text-anchor="middle" dominant-baseline="middle"%3E' + project.title + '%3C/text%3E%3C/svg%3E';
                    }}
                  />
                  {project.featured && (
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-[#10B981] text-white border-0">
                        Featured
                      </Badge>
                    </div>
                  )}
                </div>

                {/* Project Details */}
                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-bold text-white group-hover:text-[#3B82F6] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-[#9CA3AF] text-sm leading-relaxed">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 4).map((tech, idx) => (
                      <Badge
                        key={idx}
                        variant="secondary"
                        className="bg-[#3B82F6]/10 text-[#3B82F6] border-0 text-xs"
                      >
                        {tech}
                      </Badge>
                    ))}
                    {project.technologies.length > 4 && (
                      <Badge
                        variant="secondary"
                        className="bg-[#3B82F6]/10 text-[#3B82F6] border-0 text-xs"
                      >
                        +{project.technologies.length - 4}
                      </Badge>
                    )}
                  </div>

                  {/* Links */}
                  <div className="flex gap-3 pt-2">
                    <Button
                      asChild
                      variant="outline"
                      size="sm"
                      className="border-[#3B82F6] text-[#3B82F6] hover:bg-[#3B82F6] hover:text-white flex-1"
                    >
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github size={16} className="mr-2" />
                        Code
                      </a>
                    </Button>
                    {project.live !== '#' && (
                      <Button
                        asChild
                        size="sm"
                        className="bg-[#3B82F6] hover:bg-[#2563EB] text-white border-0 flex-1"
                      >
                        <a href={project.live} target="_blank" rel="noopener noreferrer">
                          <ExternalLink size={16} className="mr-2" />
                          Live Demo
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
