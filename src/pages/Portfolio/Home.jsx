import React from 'react';
import { ArrowRight, Code, Palette, Terminal, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../../components/Button';
import Card from '../../components/Card';
import { sampleData } from '../../data/sampleData';

const Home = () => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-primary/20 rounded-full blur-3xl opacity-30 animate-pulse-slow"></div>
          <div className="absolute bottom-0 right-0 w-[800px] h-[600px] bg-secondary/20 rounded-full blur-3xl opacity-30"></div>
        </div>
        
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-medium mb-6 animate-slide-up">
            <span className="flex w-2 h-2 bg-primary rounded-full mr-2 animate-pulse"></span>
            Available for freelance work
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-8 animate-slide-up animation-delay-100">
            Building digital <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
              experiences that matter.
            </span>
          </h1>
          
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto mb-10 animate-slide-up animation-delay-200">
            I'm a Full Stack Developer specializing in building exceptional digital experiences. 
            Currently focused on building accessible, human-centered products.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up animation-delay-300">
            <Link to="/projects">
              <Button size="lg" icon={ArrowRight}>View My Work</Button>
            </Link>
            <Link to="/contact">
              <Button variant="secondary" size="lg">Contact Me</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 bg-slate-50 dark:bg-slate-800/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">My Expertise</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              I combine technical skills with design principles to create comprehensive solutions.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Code, title: 'Frontend Dev', desc: 'React, Vue, Tailwind CSS' },
              { icon: Terminal, title: 'Backend Dev', desc: 'Node.js, Python, SQL' },
              { icon: Palette, title: 'UI/UX Design', desc: 'Figma, Prototyping' },
              { icon: Cpu, title: 'System Arch', desc: 'Cloud, DevOps, CI/CD' },
            ].map((skill, index) => (
              <Card key={index} className="text-center hover:-translate-y-2 transition-transform duration-300">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-6">
                  <skill.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{skill.title}</h3>
                <p className="text-slate-600 dark:text-slate-400">{skill.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects Preview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Featured Projects</h2>
              <p className="text-slate-600 dark:text-slate-400">Some of my recent work.</p>
            </div>
            <Link to="/projects" className="hidden md:flex items-center text-primary font-medium hover:underline">
              View all projects <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {sampleData.projects.slice(0, 2).map((project) => (
              <Link key={project.id} to={`/projects/${project.id}`} className="group">
                <div className="relative overflow-hidden rounded-xl mb-4">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-64 object-cover transform group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="text-white font-medium px-4 py-2 border border-white/30 rounded-full backdrop-blur-sm">
                      View Case Study
                    </span>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 mt-2 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-xs font-medium px-2.5 py-0.5 rounded bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300">
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
          
          <div className="mt-12 text-center md:hidden">
            <Link to="/projects">
              <Button variant="outline" className="w-full">View All Projects</Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
