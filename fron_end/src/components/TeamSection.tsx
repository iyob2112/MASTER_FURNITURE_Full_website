'use client';

import React from 'react';
import { Users } from 'lucide-react';
import { TEAM_MEMBERS } from '@/data/products';

export const TeamSection: React.FC = () => {
  return (
    <section id="team" className="py-20 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 bg-gray-100 border border-gray-300 px-4 py-1.5 rounded-full text-gray-800 text-xs font-semibold uppercase tracking-widest">
            <Users className="w-4 h-4 text-gray-900" />
            <span>Master Craftsmen & Leadership</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-gray-900 tracking-tight">
            Meet Our <span className="text-gray-900 underline decoration-gray-400">Atelier Leadership</span>
          </h2>
          <p className="text-gray-600 text-sm sm:text-base font-light">
            Guided by veteran woodworkers, spatial architects, and timber sustainability engineers.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TEAM_MEMBERS.map((member) => (
            <div
              key={member.id}
              className="bg-white p-6 rounded-3xl border border-gray-200 hover:border-gray-400 space-y-4 text-left group transition-all shadow-sm hover:shadow-md"
            >
              <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-gray-100 border border-gray-200">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-md text-gray-900 text-[10px] font-bold px-2.5 py-1 rounded-full border border-gray-200 shadow-sm">
                  {member.experience}
                </span>
              </div>

              <div className="space-y-1">
                <h3 className="font-serif text-xl font-bold text-gray-900 group-hover:text-gray-600 transition-colors">
                  {member.name}
                </h3>
                <span className="text-xs text-gray-700 font-bold block uppercase tracking-wider">
                  {member.role}
                </span>
              </div>

              <p className="text-xs text-gray-500 font-light leading-relaxed">
                {member.bio}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
