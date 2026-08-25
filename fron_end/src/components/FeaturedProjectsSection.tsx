'use client';

import React, { useState } from 'react';
import { Building2, MapPin, Calendar, CheckCircle2, ChevronRight, Eye, Sparkles } from 'lucide-react';
import { FEATURED_PROJECTS } from '@/data/products';
import { ProjectShowcase } from '@/types';

export const FeaturedProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectShowcase | null>(null);

  return (
    <section id="portfolio" className="py-20 sm:py-24 bg-gray-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 bg-gray-200 border border-gray-300 px-4 py-1.5 rounded-full text-gray-800 text-xs font-semibold uppercase tracking-widest">
            <Building2 className="w-4 h-4 text-gray-900" />
            <span>Partition 14: Happy Customer Projects</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-gray-900 tracking-tight">
            Featured <span className="text-gray-900 underline decoration-gray-400">Portfolio & Client Projects</span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base font-light">
            Explore turnkey executive office installations, reception counter fitting, and luxury penthouse projects completed for our global clientele.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {FEATURED_PROJECTS.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="bg-white rounded-3xl overflow-hidden border border-gray-200 hover:border-gray-400 group cursor-pointer flex flex-col justify-between transition-all duration-300 shadow-sm hover:shadow-xl text-left"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-gray-100">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <span className="absolute top-4 left-4 bg-white/90 backdrop-blur-md text-gray-900 text-[10px] font-bold px-3 py-1 rounded-full border border-gray-200 shadow-sm">
                  {project.category}
                </span>
              </div>

              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-gray-600 font-semibold">
                    <MapPin className="w-3.5 h-3.5 text-gray-800" />
                    <span>{project.location}</span>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-gray-900 group-hover:text-gray-600 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-xs text-gray-500 line-clamp-2 font-light">
                    "{project.testimonialQuote}"
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs">
                  <span className="text-gray-400 font-mono">Completed {project.completionYear}</span>
                  <span className="text-gray-900 font-bold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                    View Project Case Study <ChevronRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Case Study Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-md animate-in fade-in">
          <div className="relative w-full max-w-3xl bg-white rounded-3xl border border-gray-200 shadow-2xl p-6 sm:p-8 space-y-6 text-left">
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-gray-100 text-gray-700 hover:bg-black hover:text-white transition-all"
            >
              ✕
            </button>

            <div className="space-y-4">
              <span className="bg-gray-100 text-gray-900 text-xs font-bold px-3 py-1 rounded-full border border-gray-300">
                {selectedProject.category}
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-gray-900">{selectedProject.title}</h2>
              <div className="flex items-center gap-4 text-xs text-gray-500 font-mono">
                <span>Client: {selectedProject.client}</span>
                <span>•</span>
                <span>{selectedProject.location}</span>
              </div>
            </div>

            <div className="aspect-[16/9] w-full rounded-2xl overflow-hidden border border-gray-200">
              <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-full object-cover" />
            </div>

            <div className="bg-gray-50 p-4 rounded-2xl border border-gray-200 space-y-2 text-xs">
              <h4 className="font-serif text-gray-900 font-bold">Scope of Installation</h4>
              <p className="text-gray-600">{selectedProject.scope}</p>
            </div>

            <div className="bg-gray-100 border border-gray-300 p-4 rounded-2xl space-y-2 text-xs">
              <p className="font-serif italic text-gray-900 text-sm">&quot;{selectedProject.testimonialQuote}&quot;</p>
              <span className="text-gray-800 font-semibold block text-right">— {selectedProject.clientRole}, {selectedProject.client}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
