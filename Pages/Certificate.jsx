import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Download, Share2, Home, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from '@/components/ui/card';

export default function Certificate() {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const courseId = searchParams.get('courseId');
  
  const { data: user } = useQuery({
    queryKey: ['user'],
    queryFn: () => base44.auth.me(),
  });

  const { data: course } = useQuery({
    queryKey: ['course', courseId],
    queryFn: async () => {
      if (!courseId) return null;
      const res = await base44.entities.Course.list({ id: courseId });
      return res[0];
    },
    enabled: !!courseId
  });

  if (!user || !course) return <div>Loading Certificate...</div>;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center py-20 px-4 relative overflow-hidden">
      {/* Background Confetti/Decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
         <div className="absolute top-0 left-0 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
         <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
      </div>

      <div className="relative max-w-4xl w-full perspective-1000">
        <div className="bg-white text-slate-900 p-2 rounded-3xl shadow-2xl transform rotate-y-12 hover:rotate-0 transition-transform duration-700 preserve-3d">
           {/* Certificate Border */}
           <div className="border-8 border-double border-blue-500 p-10 rounded-2xl bg-gradient-to-br from-white via-blue-50 to-white relative overflow-hidden">
              
              {/* Decorative Corner Ribbons */}
              <div className="absolute top-0 left-0 w-32 h-32 bg-gradient-to-br from-yellow-400 to-orange-500 transform -translate-x-16 -translate-y-16 rotate-45 shadow-lg z-10"></div>
              <div className="absolute bottom-0 right-0 w-32 h-32 bg-gradient-to-br from-yellow-400 to-orange-500 transform translate-x-16 translate-y-16 rotate-45 shadow-lg z-10"></div>

              <div className="text-center space-y-8 relative z-20">
                 {/* Header */}
                 <div className="space-y-2">
                    <div className="inline-block p-4 rounded-full bg-blue-100 mb-4 animate-bounce">
                       <Award className="w-16 h-16 text-blue-600" />
                    </div>
                    <h1 className="text-5xl font-black text-blue-900 tracking-wider uppercase font-serif">Certificate of Mastery</h1>
                    <p className="text-xl text-blue-600 font-medium">This certifies that</p>
                 </div>

                 {/* User Name */}
                 <div className="py-4 border-b-4 border-blue-900/10 inline-block w-3/4 mx-auto">
                    <h2 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 font-cursive">
                       {user.full_name || user.email.split('@')[0]}
                    </h2>
                 </div>

                 {/* Achievement Text */}
                 <div className="space-y-4">
                    <p className="text-xl text-slate-600">
                       Has successfully completed all missions in the
                    </p>
                    <h3 className="text-3xl font-bold text-slate-800">{course.name} Masterclass</h3>
                    <p className="text-lg text-slate-500 italic">
                       Demonstrating exceptional skill in coding and logic.
                    </p>
                 </div>

                 {/* Footer/Signature */}
                 <div className="flex justify-between items-end pt-12 px-10">
                    <div className="text-center">
                       <div className="h-16 w-32 border-b-2 border-slate-400 mb-2 flex items-end justify-center pb-2">
                          <span className="font-cursive text-2xl text-blue-600 transform -rotate-12 block">Unit-42</span>
                       </div>
                       <p className="text-sm text-slate-500 uppercase tracking-widest font-bold">AI Tutor</p>
                    </div>
                    
                    <div className="w-24 h-24 relative">
                       <div className="absolute inset-0 border-4 border-blue-900 rounded-full flex items-center justify-center opacity-20 rotate-12"></div>
                       <div className="absolute inset-2 border-2 border-blue-900 rounded-full flex items-center justify-center opacity-20 -rotate-6"></div>
                       <div className="absolute inset-0 flex items-center justify-center">
                          <Award className="w-12 h-12 text-blue-900/30" />
                       </div>
                    </div>

                    <div className="text-center">
                       <div className="h-16 w-32 border-b-2 border-slate-400 mb-2 flex items-end justify-center pb-2">
                          <span className="text-sm text-slate-400">{new Date().toLocaleDateString()}</span>
                       </div>
                       <p className="text-sm text-slate-500 uppercase tracking-widest font-bold">Date</p>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </div>

      <div className="mt-10 flex gap-4 z-50">
         <Button size="lg" className="rounded-full bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-600/30">
            <Download className="w-5 h-5 mr-2" /> Download PDF
         </Button>
         <Button size="lg" variant="outline" className="rounded-full bg-white/10 text-white border-white/20 hover:bg-white/20 backdrop-blur-md">
            <Share2 className="w-5 h-5 mr-2" /> Share Achievement
         </Button>
         <Link to={createPageUrl('Home')}>
            <Button size="lg" variant="ghost" className="rounded-full text-gray-400 hover:text-white">
               <Home className="w-5 h-5 mr-2" /> Back to Home
            </Button>
         </Link>
      </div>
    </div>
  );
}