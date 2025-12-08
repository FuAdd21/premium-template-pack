import React from 'react';
import { 
  Code, 
  Palette, 
  Terminal, 
  Cpu, 
  Zap, 
  Shield, 
  CheckCircle, 
  Mail, 
  Award, 
  Users, 
  Briefcase,
  Twitter,
  Linkedin,
  Github
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../../components/Button';
import Card from '../../components/Card';
import { sampleData } from '../../data/sampleData';

const About = () => {
  const iconMap = {
    Zap: Zap,
    Shield: Shield,
    CheckCircle: CheckCircle,
  };

  return (
    <div className="animate-fade-in">
      {/* 1. Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] dark:bg-[radial-gradient(#ffffff15_1px,transparent_1px)] opacity-50"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/50 to-white dark:from-black/80 dark:via-black/50 dark:to-black"></div>
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-6 animate-slide-up">
            More than just <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
              pixels and code.
            </span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-10 animate-slide-up animation-delay-100">
            I'm a passionate developer and designer on a mission to build the web of tomorrow.
          </p>
        </div>
      </section>

      {/* 2. Personal Story Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary to-secondary rounded-2xl blur-lg opacity-30"></div>
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80" 
                alt="Profile" 
                className="relative rounded-2xl shadow-2xl w-full object-cover h-[500px]"
              />
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-6">
                My Journey
              </h2>
              <div className="space-y-4 text-slate-600 dark:text-slate-400 leading-relaxed">
                <p>
                  It all started with a simple "Hello World". Over the years, I've evolved from a curious tinkerer to a full-stack architect, driven by the endless possibilities of technology.
                </p>
                <p>
                  I believe in the power of clean code and intuitive design. My approach is user-centric, ensuring that every pixel serves a purpose and every interaction feels natural.
                </p>
                <ul className="space-y-2 mt-6">
                  {['Passionate about accessibility', 'Clean code advocate', 'Continuous learner'].map((item, i) => (
                    <li key={i} className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-primary mr-3"></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Skills & Expertise */}
      <section className="py-20 bg-slate-50 dark:bg-zinc-900/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Technical Expertise</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              A diverse skillset to tackle any challenge.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Code, title: 'Frontend', skills: ['React', 'Vue', 'Tailwind', 'TypeScript'] },
              { icon: Terminal, title: 'Backend', skills: ['Node.js', 'Python', 'PostgreSQL', 'Redis'] },
              { icon: Palette, title: 'Design', skills: ['Figma', 'Adobe XD', 'UI/UX', 'Prototyping'] },
              { icon: Cpu, title: 'DevOps', skills: ['AWS', 'Docker', 'CI/CD', 'Kubernetes'] },
            ].map((area, index) => (
              <Card key={index} className="hover:border-primary/50 transition-colors">
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6 text-primary">
                  <area.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">{area.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {area.skills.map(skill => (
                    <span key={skill} className="text-xs font-medium px-2.5 py-1 rounded bg-slate-100 text-slate-700 dark:bg-zinc-800 dark:text-slate-300">
                      {skill}
                    </span>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Experience Timeline */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Experience</h2>
          </div>
          
          <div className="max-w-3xl mx-auto space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 before:to-transparent dark:before:via-zinc-700">
            {sampleData.experience.map((job, index) => (
              <div key={index} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-300 group-hover:bg-primary text-slate-500 group-hover:text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 transition-colors dark:bg-zinc-800 dark:border-zinc-900">
                  <Briefcase className="w-5 h-5" />
                </div>
                <Card className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 relative">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-bold text-slate-900 dark:text-white">{job.role}</h3>
                    <span className="text-xs font-medium px-2 py-1 rounded bg-primary/10 text-primary">{job.year}</span>
                  </div>
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">{job.company}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">{job.description}</p>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Achievements */}
      <section className="py-20 bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {sampleData.achievements.map((item, index) => (
              <div key={index} className="p-4">
                <div className="text-4xl md:text-5xl font-extrabold mb-2">{item.number}</div>
                <div className="text-white/80 font-medium">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Meet the Team</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              The creative minds behind the magic.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {sampleData.team.map((member, index) => (
              <Card key={index} className="text-center p-6 group">
                <div className="relative w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden ring-4 ring-slate-100 dark:ring-zinc-800 group-hover:ring-primary/50 transition-all">
                  <img src={member.image} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1">{member.name}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">{member.role}</p>
                <div className="flex justify-center gap-4">
                  {[Twitter, Linkedin, Github].map((Icon, i) => (
                    <a key={i} href="#" className="text-slate-400 hover:text-primary transition-colors">
                      <Icon className="w-5 h-5" />
                    </a>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Mission, Vision, Values */}
      <section className="py-20 bg-slate-50 dark:bg-zinc-900/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {sampleData.values.map((value, index) => {
              const Icon = iconMap[value.icon] || Zap;
              return (
                <div key={index} className="text-center p-6">
                  <div className="w-16 h-16 mx-auto bg-white dark:bg-zinc-800 rounded-2xl flex items-center justify-center shadow-lg mb-6 text-primary">
                    <Icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{value.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-secondary/10 dark:from-primary/5 dark:to-secondary/5"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
            Want to work together?
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-10">
            I'm currently available for freelance projects and open to full-time opportunities.
          </p>
          <Link to="/contact">
            <Button size="lg" className="shadow-xl shadow-primary/20 hover:shadow-primary/40 hover:scale-105 transition-all duration-300">
              Get in Touch <Mail className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;
