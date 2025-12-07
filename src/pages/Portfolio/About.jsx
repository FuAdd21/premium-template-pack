import React from 'react';
import { Download, Briefcase, GraduationCap } from 'lucide-react';
import Button from '../../components/Button';
import Card from '../../components/Card';

const About = () => {
  return (
    <div className="pt-32 pb-20 animate-fade-in">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
            About Me
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
            I'm a passionate developer with a keen eye for design. I build digital products that are not only functional but also beautiful and easy to use.
          </p>
          <div className="mt-8">
            <Button icon={Download}>Download Resume</Button>
          </div>
        </div>

        {/* Bio Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary to-secondary rounded-2xl transform rotate-3 scale-105 opacity-20"></div>
            <img 
              src="https://via.placeholder.com/600x600" 
              alt="Profile" 
              className="relative rounded-2xl shadow-2xl w-full object-cover aspect-square"
            />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-6">
              My Journey
            </h2>
            <div className="space-y-4 text-slate-600 dark:text-slate-400">
              <p>
                I started my coding journey 5 years ago when I discovered the joy of automating simple tasks. Since then, I've worked with startups and established companies to build scalable web applications.
              </p>
              <p>
                My philosophy is simple: <strong className="text-slate-900 dark:text-white">Code is poetry.</strong> It should be clean, efficient, and expressive. I strive to write code that is not only functional but also maintainable and scalable.
              </p>
              <p>
                When I'm not coding, you can find me hiking, reading sci-fi novels, or experimenting with new cooking recipes.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-6 mt-8">
              <div>
                <span className="block text-3xl font-bold text-primary">5+</span>
                <span className="text-sm text-slate-500">Years Experience</span>
              </div>
              <div>
                <span className="block text-3xl font-bold text-primary">50+</span>
                <span className="text-sm text-slate-500">Projects Completed</span>
              </div>
              <div>
                <span className="block text-3xl font-bold text-primary">20+</span>
                <span className="text-sm text-slate-500">Happy Clients</span>
              </div>
              <div>
                <span className="block text-3xl font-bold text-primary">100%</span>
                <span className="text-sm text-slate-500">Job Success</span>
              </div>
            </div>
          </div>
        </div>

        {/* Experience & Education */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h3 className="flex items-center text-2xl font-bold text-slate-900 dark:text-white mb-8">
              <Briefcase className="w-6 h-6 mr-3 text-primary" />
              Experience
            </h3>
            <div className="space-y-6">
              {[
                { role: 'Senior Frontend Dev', company: 'Tech Corp', period: '2021 - Present', desc: 'Leading the frontend team and architecting the new design system.' },
                { role: 'Full Stack Developer', company: 'StartUp Inc', period: '2019 - 2021', desc: 'Built the MVP from scratch and scaled it to 10k users.' },
                { role: 'Junior Developer', company: 'Web Agency', period: '2018 - 2019', desc: 'Developed responsive websites for various clients.' },
              ].map((job, index) => (
                <Card key={index} className="relative pl-8 border-l-2 border-primary/20 rounded-l-none border-y-0 border-r-0 hover:border-l-primary transition-colors">
                  <div className="absolute left-[-5px] top-8 w-2.5 h-2.5 rounded-full bg-primary ring-4 ring-white dark:ring-slate-900"></div>
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white">{job.role}</h4>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-primary font-medium">{job.company}</span>
                    <span className="text-sm text-slate-500">{job.period}</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 text-sm">{job.desc}</p>
                </Card>
              ))}
            </div>
          </div>

          <div>
            <h3 className="flex items-center text-2xl font-bold text-slate-900 dark:text-white mb-8">
              <GraduationCap className="w-6 h-6 mr-3 text-primary" />
              Education
            </h3>
            <div className="space-y-6">
              {[
                { degree: 'Master in Computer Science', school: 'Tech University', period: '2016 - 2018', desc: 'Specialized in Artificial Intelligence and Machine Learning.' },
                { degree: 'Bachelor in Software Eng', school: 'State College', period: '2012 - 2016', desc: 'Graduated with honors. President of the Coding Club.' },
              ].map((edu, index) => (
                <Card key={index} className="relative pl-8 border-l-2 border-secondary/20 rounded-l-none border-y-0 border-r-0 hover:border-l-secondary transition-colors">
                  <div className="absolute left-[-5px] top-8 w-2.5 h-2.5 rounded-full bg-secondary ring-4 ring-white dark:ring-slate-900"></div>
                  <h4 className="text-lg font-bold text-slate-900 dark:text-white">{edu.degree}</h4>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-secondary font-medium">{edu.school}</span>
                    <span className="text-sm text-slate-500">{edu.period}</span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 text-sm">{edu.desc}</p>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
