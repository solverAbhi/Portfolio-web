import React, { useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { useToast } from '../hooks/use-toast';
import { Mail, Phone, MapPin, Github, Linkedin, Send } from 'lucide-react';
import { personalInfo } from '../data/mock';

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Import API dynamically
      const { contactAPI } = await import('../api/api');
      
      // Submit to backend
      const response = await contactAPI.submit(formData);
      
      toast({
        title: "Message Sent Successfully!",
        description: response.message || "Thank you for reaching out. I'll get back to you soon.",
      });
      
      // Reset form
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      console.error('Contact form error:', error);
      
      // Check if rate limited
      if (error.detail && error.detail.includes('Rate limit')) {
        toast({
          title: "Too Many Requests",
          description: "You've reached the submission limit. Please try again later.",
          variant: "destructive"
        });
      } else {
        toast({
          title: "Error Sending Message",
          description: "Something went wrong. Please try again or email me directly.",
          variant: "destructive"
        });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: personalInfo.email,
      href: `mailto:${personalInfo.email}`
    },
    {
      icon: Phone,
      label: 'Phone',
      value: personalInfo.phone,
      href: `tel:${personalInfo.phone}`
    },
    {
      icon: MapPin,
      label: 'Location',
      value: personalInfo.location,
      href: null
    }
  ];

  const socialLinks = [
    { icon: Github, label: 'GitHub', href: personalInfo.github },
    { icon: Linkedin, label: 'LinkedIn', href: personalInfo.linkedin }
  ];

  return (
    <section id="contact" className="py-20 bg-[#0A0A0B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-12">
          {/* Section Header */}
          <div className="text-center space-y-4">
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Get In <span className="text-[#3B82F6]">Touch</span>
            </h2>
            <p className="text-[#9CA3AF] max-w-2xl mx-auto">
              Have a project in mind or want to collaborate? Let's connect and build something amazing together.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div className="space-y-6">
                {contactInfo.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <Card
                      key={index}
                      className="bg-[#121214] border-[#27272A] p-6 hover:border-[#3B82F6] transition-all"
                    >
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-[#3B82F6]/10 rounded-lg flex items-center justify-center">
                          <Icon className="text-[#3B82F6]" size={24} />
                        </div>
                        <div>
                          <p className="text-sm text-[#9CA3AF] mb-1">{item.label}</p>
                          {item.href ? (
                            <a
                              href={item.href}
                              className="text-white hover:text-[#3B82F6] transition-colors font-medium"
                            >
                              {item.value}
                            </a>
                          ) : (
                            <p className="text-white font-medium">{item.value}</p>
                          )}
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>

              {/* Social Links */}
              <Card className="bg-[#121214] border-[#27272A] p-6">
                <h3 className="text-white font-semibold mb-4">Connect With Me</h3>
                <div className="flex gap-4">
                  {socialLinks.map((social, index) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={index}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-12 h-12 bg-[#3B82F6]/10 rounded-lg flex items-center justify-center text-[#3B82F6] hover:bg-[#3B82F6] hover:text-white transition-all hover:scale-110"
                        aria-label={social.label}
                      >
                        <Icon size={20} />
                      </a>
                    );
                  })}
                </div>
              </Card>
            </div>

            {/* Contact Form */}
            <Card className="bg-[#121214] border-[#27272A] p-8">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm text-[#9CA3AF] font-medium">
                    Name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    required
                    className="bg-[#1A1A1D] border-[#27272A] text-white placeholder:text-[#9CA3AF] focus:border-[#3B82F6]"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm text-[#9CA3AF] font-medium">
                    Email
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your.email@example.com"
                    required
                    className="bg-[#1A1A1D] border-[#27272A] text-white placeholder:text-[#9CA3AF] focus:border-[#3B82F6]"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm text-[#9CA3AF] font-medium">
                    Subject
                  </label>
                  <Input
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project Inquiry / Collaboration / Job Opportunity"
                    required
                    className="bg-[#1A1A1D] border-[#27272A] text-white placeholder:text-[#9CA3AF] focus:border-[#3B82F6]"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm text-[#9CA3AF] font-medium">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project or inquiry..."
                    required
                    rows={5}
                    className="bg-[#1A1A1D] border-[#27272A] text-white placeholder:text-[#9CA3AF] focus:border-[#3B82F6] resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#3B82F6] hover:bg-[#2563EB] text-white border-0 transition-all hover:scale-105"
                >
                  {isSubmitting ? (
                    'Sending...'
                  ) : (
                    <>
                      <Send size={16} className="mr-2" />
                      Send Message
                    </>
                  )}
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
