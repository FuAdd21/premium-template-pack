import React from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Code, 
  Palette, 
  Terminal, 
  Cpu, 
  Zap, 
  Shield, 
  Smartphone, 
  Moon, 
  Star, 
  CheckCircle,
  Mail
} from 'lucide-react';
import Button from '../../components/Button';
import Card from '../../components/Card';
import { sampleData } from '../../data/sampleData';

const Home = () => {
  const iconMap = {
    Zap: Zap,
    Shield: Shield,
    Smartphone: Smartphone,
    Moon: Moon,
    Code: Code,
    Palette: Palette,
  };

  return (
    <div className="animate-fade-in">
      {/* 1. Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] dark:bg-[radial-gradient(#ffffff15_1px,transparent_1px)] opacity-50"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/50 to-white dark:from-black/80 dark:via-black/50 dark:to-black"></div>
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center px-3 py-1 rounded-full border border-primary/30 bg-primary/5 text-primary text-sm font-medium mb-8 animate-slide-up backdrop-blur-sm">
            <span className="flex w-2 h-2 bg-primary rounded-full mr-2 animate-pulse"></span>
            Available for new projects
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight text-slate-900 dark:text-white mb-8 animate-slide-up animation-delay-100">
            Crafting digital <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-secondary to-primary bg-300% animate-gradient">
              masterpieces.
            </span>
          </h1>
          
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-10 animate-slide-up animation-delay-200 leading-relaxed">
            I build accessible, pixel-perfect, and performant web experiences. 
            Elevate your brand with a premium digital presence.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up animation-delay-300">
            <Link to="/projects">
              <Button size="lg" icon={ArrowRight} className="shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-shadow">
                View My Work
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="secondary" size="lg">Contact Me</Button>
            </Link>
          </div>

          {/* Hero Image/Mockup */}
          <div className="mt-20 relative max-w-5xl mx-auto animate-slide-up animation-delay-300">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-2xl blur opacity-20 dark:opacity-40"></div>
            <img 
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=2000&q=80" 
              alt="Workspace" 
              className="relative rounded-2xl shadow-2xl border border-slate-200 dark:border-zinc-800 w-full object-cover h-[400px] md:h-[600px]"
            />
          </div>
        </div>
      </section>

      {/* 2. Features Section */}
      <section className="py-24 bg-slate-50 dark:bg-zinc-900/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Why Choose Me</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              I deliver more than just code. I provide complete digital solutions.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {sampleData.features.map((feature, index) => {
              const Icon = iconMap[feature.icon] || Zap;
              return (
                <Card key={index} glass className="hover:-translate-y-2 transition-transform duration-300">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6 text-primary">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">{feature.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{feature.description}</p>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Portfolio Showcase */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Selected Work</h2>
              <p className="text-slate-600 dark:text-slate-400">A selection of my recent projects.</p>
            </div>
            <Link to="/projects" className="hidden md:flex items-center text-primary font-medium hover:underline">
              View all projects <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {sampleData.projects.map((project) => (
              <Link key={project.id} to={`/projects/${project.id}`} className="group block">
                <div className="relative overflow-hidden rounded-2xl mb-5 border border-slate-200 dark:border-zinc-800">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-80 object-cover transform group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="text-white font-medium px-6 py-3 border border-white/30 rounded-full backdrop-blur-md hover:bg-white/10 transition-colors">
                      View Case Study
                    </span>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors mb-2">
                  {project.title}
                </h3>
                <p className="text-slate-600 dark:text-slate-400 mb-4 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-xs font-medium px-3 py-1 rounded-full bg-slate-100 text-slate-700 dark:bg-zinc-800 dark:text-slate-300">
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

      {/* 4. Services Section */}
      <section className="py-24 bg-slate-50 dark:bg-zinc-900/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">What I Offer</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Comprehensive design and development services for your business.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {sampleData.services.map((service, index) => {
              const Icon = iconMap[service.icon] || Code;
              return (
                <Card key={index} className="p-8 hover:border-primary/50 transition-colors">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-6 text-white shadow-lg shadow-primary/20">
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">{service.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400 mb-8 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-3 mb-8">
                    {[1, 2, 3].map((i) => (
                      <li key={i} className="flex items-center text-sm text-slate-500 dark:text-slate-400">
                        <CheckCircle className="w-4 h-4 text-green-500 mr-2" />
                        Professional Feature {i}
                      </li>
                    ))}
                  </ul>
                  <Button variant="outline" className="w-full">Learn More</Button>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Testimonials Section */}
      <section className="py-24 overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Client Stories</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
              Don't just take my word for it. Here's what others say.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {sampleData.testimonials.map((testimonial, index) => (
              <Card key={index} glass className="relative p-8">
                <div className="flex items-center gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-slate-700 dark:text-slate-300 mb-8 italic leading-relaxed">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center gap-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name} 
                    className="w-12 h-12 rounded-full object-cover ring-2 ring-primary/20"
                  />
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">{testimonial.name}</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{testimonial.role}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-secondary/10 dark:from-primary/5 dark:to-secondary/5"></div>
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">
            Ready to start your project?
          </h2>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-10">
            Let's collaborate to build something amazing together.
          </p>
          <Link to="/contact">
            <Button size="lg" className="shadow-xl shadow-primary/20 hover:shadow-primary/40 hover:scale-105 transition-all duration-300">
              Start a Conversation <Mail className="w-4 h-4 ml-2" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
