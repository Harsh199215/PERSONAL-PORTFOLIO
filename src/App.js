import React, { useState, useEffect } from 'react';
import { Menu, X, Github, Linkedin, Mail, Phone, MapPin, ExternalLink, Code, Briefcase, GraduationCap, Award } from 'lucide-react';

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      const sections = ['home', 'about', 'projects', 'skills', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  const projects = [
    {
      title: "Real-Time Chat Application",
      tech: "React, Node.js, Express, MongoDB, Socket.IO",
      year: "2025",
      description: "Developed a real-time chat application with instant bi-directional messaging, WebSocket-based updates, and scalable communication using Socket.IO rooms.",
      highlights: ["RESTful APIs", "Real-time messaging", "Typing indicators", "Online status"]
    },
    {
      title: "Weather Detection System",
      tech: "HTML, CSS, JavaScript, OpenWeatherMap API",
      year: "2025",
      description: "Built a responsive weather app with location search, current conditions, and dynamic weather icons using API integration.",
      highlights: ["API Integration", "Responsive Design", "Asynchronous Programming", "Git & GitHub"]
    },
    {
      title: "To-Do List Application",
      tech: "HTML, CSS, JavaScript",
      year: "2024",
      description: "Created a fully functional task management app with creation, deletion, filtering, and responsive UI without external libraries.",
      highlights: ["DOM Manipulation", "Event Handling", "Responsive UI", "CSS Flexbox/Grid"]
    }
  ];

  const skills = {
    "Languages": ["JavaScript", "C++", "HTML", "CSS", "SQL"],
    "Frontend": ["React.js", "Tailwind CSS", "Responsive Design"],
    "Backend": ["Node.js", "Express.js", "MongoDB", "RESTful APIs"],
    "Concepts": ["Data Structures & Algorithms", "OOP", "Database Management", "Computer Networks", "Operating Systems"]
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-900/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              YKG
            </div>
            
            <div className="hidden md:flex space-x-8">
              {['home', 'about', 'projects', 'skills', 'contact'].map(item => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`capitalize transition-colors ${activeSection === item ? 'text-purple-400' : 'text-gray-300 hover:text-purple-400'}`}
                >
                  {item}
                </button>
              ))}
            </div>

            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden text-white">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-slate-900/95 backdrop-blur-sm">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {['home', 'about', 'projects', 'skills', 'contact'].map(item => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className="block w-full text-left px-3 py-2 text-gray-300 hover:text-purple-400 capitalize"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 animate-fade-in">
            Yash Kumar Gupta
          </h1>
          <p className="text-xl md:text-2xl text-purple-300 mb-6">
            Computer Science & Engineering Student
          </p>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto mb-8">
            Passionate about creating cutting-edge solutions and tackling complex challenges through innovative technology
          </p>
          <div className="flex justify-center gap-4 mb-8">
            <a href="https://github.com/yashk9844" target="_blank" rel="noopener noreferrer" className="p-3 bg-purple-600 hover:bg-purple-700 rounded-full transition-colors">
              <Github size={24} className="text-white" />
            </a>
            <a href="https://linkedin.com/in/yashk9844" target="_blank" rel="noopener noreferrer" className="p-3 bg-purple-600 hover:bg-purple-700 rounded-full transition-colors">
              <Linkedin size={24} className="text-white" />
            </a>
            <a href="mailto:yashk9844@gmail.com" className="p-3 bg-purple-600 hover:bg-purple-700 rounded-full transition-colors">
              <Mail size={24} className="text-white" />
            </a>
          </div>
          <button
            onClick={() => scrollToSection('projects')}
            className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-semibold hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-105"
          >
            View My Work
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-12 text-center">About Me</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8 border border-purple-500/20">
              <div className="flex items-center gap-3 mb-4">
                <GraduationCap className="text-purple-400" size={28} />
                <h3 className="text-2xl font-bold text-white">Education</h3>
              </div>
              <div className="space-y-4 text-gray-300">
                <div>
                  <p className="font-semibold text-purple-300">Chandigarh University</p>
                  <p className="text-sm">B.E. in Computer Science & Engineering</p>
                  <p className="text-sm">CGPA: 6.992 | 2022 - 2026</p>
                </div>
                <div>
                  <p className="font-semibold text-purple-300">CBSE - 12th</p>
                  <p className="text-sm">65.8% | Guru Govind Singh Public School</p>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-8 border border-purple-500/20">
              <div className="flex items-center gap-3 mb-4">
                <Award className="text-purple-400" size={28} />
                <h3 className="text-2xl font-bold text-white">Leadership</h3>
              </div>
              <div className="text-gray-300">
                <p className="font-semibold text-purple-300 mb-2">Co-Manager - Crypto Connect Club</p>
                <p className="text-sm mb-3">Chandigarh University | 2024 - Present</p>
                <p className="text-sm">Organized expert talks, workshops, and technical events. Demonstrated strong leadership, coordination, and communication skills while fostering collaborative learning.</p>
              </div>
            </div>
          </div>

          <div className="mt-8 bg-white/10 backdrop-blur-sm rounded-lg p-8 border border-purple-500/20">
            <div className="flex items-center gap-3 mb-4">
              <Briefcase className="text-purple-400" size={28} />
              <h3 className="text-2xl font-bold text-white">Objective</h3>
            </div>
            <p className="text-gray-300 leading-relaxed">
              As a diligent BE student specializing in Computer Science and Engineering, I leverage my technical skills and innovative mindset to create cutting-edge solutions. I'm keen to work in a dynamic environment where I can continuously learn and grow, collaborating with teams to tackle complex challenges and make meaningful contributions to the industry.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-4 text-gray-300">
            <div className="flex items-center gap-2">
              <MapPin size={18} className="text-purple-400" />
              <span>Dhanbad, Jharkhand</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone size={18} className="text-purple-400" />
              <span>+91-7209851980</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail size={18} className="text-purple-400" />
              <span>yashk9844@gmail.com</span>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-6xl mx-auto w-full">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-12 text-center">Projects</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-purple-500/20 hover:border-purple-500/50 transition-all transform hover:scale-105">
                <div className="flex items-start justify-between mb-3">
                  <Code className="text-purple-400" size={24} />
                  <span className="text-sm text-purple-300">{project.year}</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                <p className="text-sm text-purple-300 mb-3">{project.tech}</p>
                <p className="text-gray-300 text-sm mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.highlights.map((highlight, i) => (
                    <span key={i} className="text-xs bg-purple-600/30 text-purple-200 px-2 py-1 rounded">
                      {highlight}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-6xl mx-auto w-full">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-12 text-center">Skills & Expertise</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-purple-500/20">
                <h3 className="text-2xl font-bold text-purple-300 mb-4">{category}</h3>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill, index) => (
                    <span key={index} className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-2xl mx-auto w-full text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">Get In Touch</h2>
          <p className="text-gray-300 mb-12 text-lg">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>
          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <a href="mailto:yashk9844@gmail.com" className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-purple-500/20 hover:border-purple-500/50 transition-all group">
              <Mail className="text-purple-400 mx-auto mb-3 group-hover:scale-110 transition-transform" size={32} />
              <p className="text-white font-semibold">Email</p>
              <p className="text-gray-300 text-sm mt-1">yashk9844@gmail.com</p>
            </a>
            <a href="https://github.com/yashk9844" target="_blank" rel="noopener noreferrer" className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-purple-500/20 hover:border-purple-500/50 transition-all group">
              <Github className="text-purple-400 mx-auto mb-3 group-hover:scale-110 transition-transform" size={32} />
              <p className="text-white font-semibold">GitHub</p>
              <p className="text-gray-300 text-sm mt-1">yashk9844</p>
            </a>
            <a href="https://linkedin.com/in/yashk9844" target="_blank" rel="noopener noreferrer" className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-purple-500/20 hover:border-purple-500/50 transition-all group">
              <Linkedin className="text-purple-400 mx-auto mb-3 group-hover:scale-110 transition-transform" size={32} />
              <p className="text-white font-semibold">LinkedIn</p>
              <p className="text-gray-300 text-sm mt-1">yashk9844</p>
            </a>
          </div>
          <a
            href="mailto:yashk9844@gmail.com"
            className="inline-block px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-full font-semibold hover:from-purple-700 hover:to-pink-700 transition-all transform hover:scale-105"
          >
            Send Message
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900/50 backdrop-blur-sm py-8 text-center text-gray-400">
        <p>© 2025 Yash Kumar Gupta. Built with React & Tailwind CSS.</p>
      </footer>
    </div>
  );
}