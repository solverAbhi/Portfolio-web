import React from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { skills } from '../data/mock';

const skillCategories = [
  { title: 'Languages', key: 'languages', color: '#3B82F6' },
  { title: 'Frameworks & Backend', key: 'frameworks', color: '#10B981' },
  { title: 'DevOps & Automation', key: 'devops', color: '#F59E0B' },
  { title: 'Cloud & Infrastructure', key: 'cloud', color: '#8B5CF6' },
  { title: 'Security', key: 'security', color: '#EF4444' },
  { title: 'Databases', key: 'databases', color: '#06B6D4' },
  { title: 'Tools & Platforms', key: 'tools', color: '#EC4899' }
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 bg-[#121214]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          {/* Section Header */}
          <div className="text-center space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Technical <span className="text-[#3B82F6]">Skills</span>
            </h2>
            <p className="text-[#9CA3AF] max-w-2xl mx-auto">
              Technologies and tools I work with to bring ideas to life
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category, index) => (
              <Card
                key={category.key}
                className="bg-[#1A1A1D] border-[#27272A] p-6 hover:border-[#3B82F6] transition-all hover:scale-105"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <div
                      className="w-1 h-8 rounded-full"
                      style={{ backgroundColor: category.color }}
                    ></div>
                    <h3 className="text-lg font-bold text-white">{category.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {skills[category.key]?.map((skill, idx) => (
                      <Badge
                        key={idx}
                        variant="secondary"
                        className="bg-[#0A0A0B] text-[#9CA3AF] border border-[#27272A] hover:border-[#3B82F6] hover:text-white transition-all text-xs"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Core Competencies */}
          <Card className="bg-[#1A1A1D] border-[#27272A] p-8">
            <div className="text-center space-y-6">
              <h3 className="text-2xl font-bold text-white">
                Core <span className="text-[#3B82F6]">Competencies</span>
              </h3>
              <div className="flex flex-wrap justify-center gap-4">
                {[
                  'Data Structures & Algorithms',
                  'Object-Oriented Programming',
                  'Computer Networks',
                  'Operating Systems',
                  'System Design',
                  'RESTful APIs',
                  'Microservices Architecture',
                  'Agile Methodologies'
                ].map((competency, idx) => (
                  <Badge
                    key={idx}
                    className="bg-[#3B82F6]/10 text-[#3B82F6] border border-[#3B82F6]/30 hover:bg-[#3B82F6] hover:text-white transition-all px-4 py-2 text-sm"
                  >
                    {competency}
                  </Badge>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Skills;
