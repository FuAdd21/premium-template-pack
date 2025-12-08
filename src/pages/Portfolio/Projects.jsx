import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

// Components
import ProjectCard from "../../components/ProjectCard";
import ProjectFilter from "../../components/ProjectFilter";
import ProjectModal from "../../components/ProjectModal";
import FeaturedProject from "../../components/FeaturedProject";
import TechStackMarquee from "../../components/TechStackMarquee";
import TestimonialCarousel from "../../components/TestimonialCarousel";

// Data
import { sampleData } from "../../data/sampleData";

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const [filteredProjects, setFilteredProjects] = useState(sampleData.projects);

  useEffect(() => {
    if (activeFilter === "All") {
      setFilteredProjects(sampleData.projects);
    } else {
      setFilteredProjects(
        sampleData.projects.filter((project) => project.category === activeFilter)
      );
    }
  }, [activeFilter]);

  return (
    <div className="min-h-screen bg-white dark:bg-black overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute top-20 right-10 w-96 h-96 bg-indigo-500/10 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-[80px]" />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 mb-8"
            >
              <Sparkles size={16} className="text-indigo-500" />
              <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                Premium Portfolio Template
              </span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-bold text-zinc-900 dark:text-white mb-6 tracking-tight">
              Crafting Digital <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-blue-600">
                Experiences
              </span>
            </h1>

            <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed mb-10">
              A curated collection of projects that showcase my passion for
              design, engineering, and user experience.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Featured Project */}
      <FeaturedProject project={sampleData.featuredProject} />

      {/* Tech Stack Marquee */}
      <TechStackMarquee techStack={sampleData.techStackLogos} />

      {/* Main Project Grid */}
      <section className="py-20" id="projects">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 dark:text-white mb-4">
              Selected Works
            </h2>
            <p className="text-zinc-600 dark:text-zinc-400">
              Explore my latest projects and experiments.
            </p>
          </div>

          <ProjectFilter
            categories={sampleData.categories}
            activeFilter={activeFilter}
            setActiveFilter={setActiveFilter}
          />

          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onClick={setSelectedProject}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <TestimonialCarousel testimonials={sampleData.testimonials} />

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-zinc-900 dark:bg-zinc-950">
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/20 blur-[120px] rounded-full" />
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to start your next project?
            </h2>
            <p className="text-xl text-zinc-400 max-w-2xl mx-auto mb-10">
              Let's collaborate and build something amazing together. I'm currently available for freelance work.
            </p>
            <button className="px-8 py-4 bg-white text-black hover:bg-zinc-200 rounded-xl font-bold text-lg transition-all hover:scale-105 flex items-center gap-2 mx-auto">
              Start a Project
              <ArrowRight size={20} />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Project Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
};

export default Projects;
