"use client";

import { Mail, Globe, MapPin, Twitter, Linkedin, Github, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

interface FooterProps {
  onPartner: () => void;
  onScrollToSection: (sectionId: string) => void;
}

const navigationItems = [
  { id: 'about', label: 'About' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'prizes', label: 'Prizes' },
  { id: 'sponsors', label: 'Sponsors' },
  { id: 'problems', label: 'Challenges' },
  { id: 'mentors', label: 'Mentors' },
  { id: 'faqs', label: 'FAQs' }
];

const socialLinks = [
  { 
    name: 'Twitter', 
    icon: Twitter, 
    href: '#',
    color: 'hover:text-blue-400'
  },
  { 
    name: 'LinkedIn', 
    icon: Linkedin, 
    href: '#',
    color: 'hover:text-blue-500'
  },
  { 
    name: 'GitHub', 
    icon: Github, 
    href: '#',
    color: 'hover:text-gray-300'
  },
  { 
    name: 'Discord', 
    icon: MessageCircle, 
    href: '#',
    color: 'hover:text-purple-400'
  }
];

export default function Footer({ onPartner, onScrollToSection }: FooterProps) {
  return (
    <footer className="bg-background border-t">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-10 h-10 bg-linear-to-r from-primary to-purple-500 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-sm">H</span>
              </div>
              <span className="text-2xl font-bold text-foreground">Hackathon 2025</span>
            </div>
            <p className="text-muted-foreground max-w-md text-lg leading-relaxed">
              Building the next generation of developers through practical, 
              real-world hackathon experiences that transform careers.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-6 text-foreground">Quick Links</h3>
            <ul className="space-y-3 text-muted-foreground">
              {navigationItems.map((item) => (
                <li key={item.id}>
                  <Button
                    variant="link"
                    onClick={() => onScrollToSection(`${item.id}-section`)}
                    className="p-0 h-auto font-normal text-muted-foreground hover:text-foreground transition-colors duration-300 text-left"
                  >
                    {item.label}
                  </Button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h3 className="font-semibold text-lg mb-6 text-foreground">Get In Touch</h3>
            <ul className="space-y-3 text-muted-foreground mb-6">
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4" />
                <span>hello@hackathon.com</span>
              </li>
              <li className="flex items-center gap-3">
                <Globe className="w-4 h-4" />
                <span>realskill.in</span>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="w-4 h-4" />
                <span>Across India</span>
              </li>
            </ul>
            
            <div className="flex space-x-4 mb-6">
              {socialLinks.map((social) => (
                <Button
                  key={social.name}
                  variant="ghost"
                  size="icon"
                  asChild
                >
                  <a
                    href={social.href}
                    className={`text-muted-foreground ${social.color} transition-colors duration-300`}
                    aria-label={social.name}
                  >
                    <social.icon className="w-5 h-5" />
                  </a>
                </Button>
              ))}
            </div>

            {/* Partner CTA */}
            <Button
              onClick={onPartner}
              className="bg-linear-to-r from-orange-500 to-red-500 text-white hover:from-orange-600 hover:to-red-600 transition-all duration-300"
            >
              Become a Partner
            </Button>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom Bar */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-lg text-center lg:text-left">
            © 2025 RealSkill Hackathon. All rights reserved. Crafted with 💙 for developers.
          </p>
          <div className="flex space-x-6 text-muted-foreground">
            <Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-foreground">
              Privacy
            </Button>
            <Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-foreground">
              Terms
            </Button>
            <Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-foreground">
              Code of Conduct
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
}