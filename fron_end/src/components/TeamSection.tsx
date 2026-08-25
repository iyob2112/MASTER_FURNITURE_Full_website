'use client';

import React from 'react';
import { Users } from 'lucide-react';
import { TEAM_MEMBERS } from '@/data/products';

export const TeamSection: React.FC = () => {
  return (
    <section id="team" className="py-24 bg-[#090B0E] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 px-4 py-1.5 rounded-full text-amber-300 text-xs font-semibold uppercase tracking-widest">
            <Users className="w-4 h-4 text-amber-400" />
            <span>Master Craftsmen & Leadership</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Meet Our <span className="gold-gradient-text">Atelier Leadership</span>
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base font-light">
            Guided by veteran Italian woodworkers, spatial architects, and timber sustainability engineers.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {TEAM_MEMBERS.map((member) => (
            <div
              key={member.id}
              className="glass-card p-6 rounded-3xl border border-white/5 hover:border-amber-500/30 space-y-4 text-left group transition-all"
            >
              <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-zinc-900 border border-white/10">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 bg-amber-500/20 backdrop-blur-md text-amber-300 text-[10px] font-bold px-2.5 py-1 rounded-full border border-amber-500/30">
                  {member.experience}
                </span>
              </div>

              <div className="space-y-1">
                <h3 className="font-serif text-xl font-bold text-white group-hover:text-amber-300 transition-colors">
                  {member.name}
                </h3>
                <span className="text-xs text-amber-400 font-semibold block uppercase tracking-wider">
                  {member.role}
                </span>
              </div>

              <p className="text-xs text-zinc-400 font-light leading-relaxed">
                {member.bio}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
