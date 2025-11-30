import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { ArrowRight, Play, Star, Zap, Box, Globe, Layout as LayoutIcon, Cpu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import WelcomeCertificate from '@/components/WelcomeCertificate';

const icons = {
  Box: Box,
  Globe: Globe,
  Layout: LayoutIcon,
  Cpu: Cpu
};

export default function Home() {
  const { data: courses, isLoading } = useQuery({
    queryKey: ['courses'],
    queryFn: () => base44.entities.Course.list(),
    initialData: []
  });

  // Mock data if empty
  const displayCourses = courses.length > 0 ? courses : [
    { id: '1', name: 'Python', description: 'AI & Data', icon: 'Box', color: '#3b82f6' },
    { id: '2', name: 'JavaScript', description: 'Web Dev', icon: 'Globe', color: '#ef4444' },
  ];

  return (
    <div className="space-y-20">
      <WelcomeCertificate />
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center text-center">
        <div className="relative z-10 space-y-8 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-blue-500/30 text-blue-300 text-sm font-medium animate-pulse-slow">
            <Zap className="w-4 h-4" />
            <span>Next Gen Learning System V.2.0</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-gray-900 via-blue-800 to-blue-500 drop-shadow-2xl">
            CODE THE <br /> FUTURE
          </h1>

          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Embark on an intergalactic journey to master the languages of machines. 
            Build, play, and conquer the digital universe.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
            <Link to={createPageUrl('LevelMap')}>
              <Button className="h-14 px-8 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-lg font-bold shadow-[0_0_30px_rgba(59,130,246,0.4)] hover:shadow-[0_0_50px_rgba(59,130,246,0.6)] transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 border border-white/20">
                <Play className="w-5 h-5 mr-2 fill-current" />
                Start Mission
              </Button>
            </Link>
            <Link to={createPageUrl('Leaderboard')}>
              <Button variant="outline" className="h-14 px-8 rounded-2xl border-white/10 bg-white/5 hover:bg-white/10 text-white backdrop-blur-sm text-lg font-medium transition-all duration-300 hover:scale-105">
                <Star className="w-5 h-5 mr-2 text-yellow-400" />
                View Leaderboard
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="py-10">
        <div className="flex items-center justify-between mb-12">
           <h2 className="text-3xl font-bold flex items-center gap-3">
             <span className="bg-blue-500 w-2 h-8 rounded-full"></span>
             Select Training Module
           </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {displayCourses.map((course, index) => {
            const Icon = icons[course.icon] || Box;
            return (
              <Link key={course.id} to={`${createPageUrl('LevelMap')}?courseId=${course.id}`} className="group">
                <div className="relative h-64 rounded-3xl p-6 glass-panel hover:bg-white/60 transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-[0_0_40px_rgba(59,130,246,0.2)] border border-white/20 overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/10 to-transparent rounded-bl-full -mr-8 -mt-8 transition-transform duration-700 group-hover:scale-150"></div>

                    <div className="relative z-10 h-full flex flex-col justify-between">
                      <div>
                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 bg-white shadow-md border border-gray-100 group-hover:scale-110 transition-transform duration-300`}>
                          <Icon className="w-7 h-7" style={{ color: course.color }} />
                        </div>
                        <h3 className="text-2xl font-bold mb-2 text-gray-900">{course.name}</h3>
                        <p className="text-sm text-gray-500">{course.description}</p>
                      </div>

                      <div className="flex items-center justify-between text-sm font-medium text-gray-400 group-hover:text-blue-600 transition-colors">
                      <span>{course.total_levels || 50} Levels</span>
                      <ArrowRight className="w-5 h-5 transform group-hover:translate-x-2 transition-transform" />
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Features Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 py-20">
       {[
         { title: 'AI Tutor Unit-42', desc: 'Your personal robotic companion guided by advanced AI.', color: 'bg-purple-500' },
         { title: 'Gamified XP System', desc: 'Earn rewards, badges, and climb the galactic leaderboard.', color: 'bg-yellow-500' },
         { title: 'Interactive 3D World', desc: 'Experience coding like never before in a fully immersive environment.', color: 'bg-pink-500' }
       ].map((feature, i) => (
         <div key={i} className="glass-panel p-8 rounded-3xl text-center hover:scale-105 transition-transform duration-300 relative overflow-hidden bg-white/60 border-white/40">
            <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-20 h-1 ${feature.color} shadow-lg`}></div>
            <h3 className="text-xl font-bold mt-4 mb-2 text-gray-900">{feature.title}</h3>
            <p className="text-gray-500">{feature.desc}</p>
         </div>
       ))}
      </section>
    </div>
  );
}