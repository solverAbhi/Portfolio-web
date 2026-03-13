import React from 'react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Award, Trophy, Star, ExternalLink } from 'lucide-react';
import { achievements, certifications } from '../data/mock';

const Achievements = () => {
  const categoryIcons = {
    achievement: Star,
    award: Trophy,
    certification: Award
  };

  const categoryColors = {
    achievement: '#3B82F6',
    award: '#10B981',
    certification: '#F59E0B'
  };

  return (
    <section id="achievements" className="py-20 bg-[#0A0A0B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          {/* Section Header */}
          <div className="text-center space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Achievements & <span className="text-[#3B82F6]">Certifications</span>
            </h2>
            <p className="text-[#9CA3AF] max-w-2xl mx-auto">
              Recognition and accomplishments throughout my journey
            </p>
          </div>

          {/* Certifications Section */}
          {certifications && certifications.length > 0 && (
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white flex items-center gap-2">
                <Award className="text-[#F59E0B]" size={28} />
                Certifications
              </h3>
              <div className="grid md:grid-cols-2 gap-6">
                {certifications.map((cert) => (
                  <Card
                    key={cert.id}
                    className="bg-[#121214] border-[#27272A] p-6 hover:border-[#F59E0B] transition-all hover:scale-105"
                  >
                    <div className="space-y-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3">
                          <div className="w-12 h-12 bg-[#F59E0B]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                            <Award className="text-[#F59E0B]" size={24} />
                          </div>
                          <div>
                            <h4 className="text-lg font-bold text-white mb-1">{cert.title}</h4>
                            <p className="text-sm text-[#3B82F6]">{cert.issuer}</p>
                          </div>
                        </div>
                      </div>
                      <p className="text-sm text-[#9CA3AF]">{cert.description}</p>
                      <div className="flex items-center justify-between pt-2">
                        <span className="text-sm text-[#9CA3AF]">{cert.date}</span>
                        {cert.credentialUrl && cert.credentialUrl !== '#' && (
                          <a
                            href={cert.credentialUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#3B82F6] hover:text-[#2563EB] flex items-center gap-1 text-sm transition-colors"
                          >
                            View Credential
                            <ExternalLink size={14} />
                          </a>
                        )}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Achievements & Awards Section */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-white flex items-center gap-2">
              <Trophy className="text-[#10B981]" size={28} />
              Achievements & Awards
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {achievements.map((achievement) => {
                const IconComponent = categoryIcons[achievement.category] || Star;
                const color = categoryColors[achievement.category] || '#3B82F6';
                
                return (
                  <Card
                    key={achievement.id}
                    className="bg-[#121214] border-[#27272A] p-6 hover:border-[#3B82F6] transition-all hover:scale-105"
                  >
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <div 
                          className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                          style={{ backgroundColor: `${color}10` }}
                        >
                          <IconComponent style={{ color }} size={24} />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-lg font-bold text-white mb-2">{achievement.title}</h4>
                          <p className="text-sm text-[#9CA3AF] leading-relaxed">
                            {achievement.description}
                          </p>
                        </div>
                      </div>
                      <Badge
                        variant="secondary"
                        className="text-xs"
                        style={{ 
                          backgroundColor: `${color}20`,
                          color: color,
                          border: 'none'
                        }}
                      >
                        {achievement.category.charAt(0).toUpperCase() + achievement.category.slice(1)}
                      </Badge>
                    </div>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Stats Summary */}
          <Card className="bg-[#121214] border-[#27272A] p-8">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold text-[#3B82F6] mb-2 font-mono">
                  {achievements.length}
                </div>
                <div className="text-[#9CA3AF]">Total Achievements</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-[#10B981] mb-2 font-mono">
                  {certifications.length}
                </div>
                <div className="text-[#9CA3AF]">Certifications</div>
              </div>
              <div>
                <div className="text-4xl font-bold text-[#F59E0B] mb-2 font-mono">
                  {achievements.filter(a => a.category === 'award').length}
                </div>
                <div className="text-[#9CA3AF]">Awards Won</div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
