import React from 'react';
import { Code, Building, Rocket, Users } from 'lucide-react';
import { Card } from './ui/card';
import { personalInfo, stats } from '../data/mock';

const iconMap = {
  code: Code,
  building: Building,
  rocket: Rocket,
  users: Users
};

const About = () => {
  return (
    <section id="about" className="py-20 bg-[#0A0A0B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-16">
          {/* Section Header */}
          <div className="text-center space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              About <span className="text-[#3B82F6]">Me</span>
            </h2>
            <p className="text-[#9CA3AF] max-w-2xl mx-auto">
              Building secure, scalable solutions with a passion for innovation
            </p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const Icon = iconMap[stat.icon];
              return (
                <Card
                  key={index}
                  className="bg-[#121214] border-[#27272A] p-6 text-center hover:border-[#3B82F6] transition-all hover:scale-105"
                >
                  <div className="flex flex-col items-center space-y-3">
                    <div className="w-12 h-12 bg-[#3B82F6]/10 rounded-lg flex items-center justify-center">
                      <Icon className="text-[#3B82F6]" size={24} />
                    </div>
                    <div className="text-3xl font-bold text-white font-mono">{stat.value}</div>
                    <div className="text-sm text-[#9CA3AF]">{stat.label}</div>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* About Content */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white">
                Crafting Digital Experiences
              </h3>
              <div className="space-y-4 text-[#9CA3AF] leading-relaxed">
                <p>
                  I'm a passionate software developer specializing in full-stack development with the MERN stack. 
                  My journey in tech is driven by a love for creating secure, efficient, and scalable solutions that make a real impact.
                </p>
                <p>
                  At miniOrange, I've had the opportunity to work on enterprise-level security solutions, 
                  implementing VPN architectures and SSO systems that protect thousands of devices and users.
                </p>
                <p>
                  Beyond professional work, I'm deeply engaged in competitive programming and open-source contributions, 
                  constantly pushing myself to learn and grow as a developer.
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <Card className="bg-[#121214] border-[#27272A] p-6">
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-[#10B981] rounded-full mt-2"></div>
                    <div>
                      <h4 className="text-white font-semibold mb-1">Enterprise Security Expert</h4>
                      <p className="text-sm text-[#9CA3AF]">
                        Reduced unauthorized access by 99.9% across 1,600+ devices
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-[#3B82F6] rounded-full mt-2"></div>
                    <div>
                      <h4 className="text-white font-semibold mb-1">Full-Stack Development</h4>
                      <p className="text-sm text-[#9CA3AF]">
                        Built scalable applications serving 10+ active users and growing
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-[#10B981] rounded-full mt-2"></div>
                    <div>
                      <h4 className="text-white font-semibold mb-1">Problem Solver</h4>
                      <p className="text-sm text-[#9CA3AF]">
                        900+ LeetCode problems solved, ranked top 2% globally
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-[#3B82F6] rounded-full mt-2"></div>
                    <div>
                      <h4 className="text-white font-semibold mb-1">Team Leader</h4>
                      <p className="text-sm text-[#9CA3AF]">
                        Mentored 4+ interns, fostering growth and collaboration
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
