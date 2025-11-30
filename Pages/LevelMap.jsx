import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Lock, Star, Play, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function LevelMap() {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const courseId = searchParams.get('courseId'); // If null, maybe show course selector or default

  const { data: course } = useQuery({
    queryKey: ['course', courseId],
    queryFn: async () => {
      if (!courseId) return null;
      const res = await base44.entities.Course.list({ id: courseId });
      return res[0];
    },
    enabled: !!courseId
  });

  const { data: lessons, isLoading } = useQuery({
    queryKey: ['lessons', courseId],
    queryFn: () => base44.entities.Lesson.list({ course_id: courseId }, { order_index: 1 }, 50),
    enabled: !!courseId
  });

  const { data: userProgress } = useQuery({
    queryKey: ['userProgress'],
    queryFn: () => base44.entities.UserProgress.list(), // In real app filter by user
  });

  // Mock levels if none found (for demo purposes)
  const levels = (lessons && lessons.length > 0) ? lessons : Array.from({ length: 10 }).map((_, i) => ({
    id: `mock-${i}`,
    title: `Level ${i + 1}`,
    description: 'Unlock the secrets of code',
    order_index: i + 1
  }));

  // Function to check level status
  const getLevelStatus = (levelId, index) => {
    if (index === 0) return 'unlocked';
    // In a real implementation, check UserProgress
    // For now, unlock first 3 for demo
    if (index < 3) return 'unlocked';
    return 'locked';
  };

  if (!courseId && !isLoading) {
    return (
      <div className="text-center pt-20">
        <h2 className="text-3xl font-bold">No Course Selected</h2>
        <Link to={createPageUrl('Home')}>
          <Button className="mt-4">Go Back</Button>
        </Link>
      </div>
    );
  }

  const [showScanner, setShowScanner] = React.useState(false);

  return (
      <div className="relative min-h-screen pb-20">
        {/* Sector Stats HUD */}
        <div className="fixed top-24 right-4 z-20 hidden md:block">
          <div className="bg-slate-900/80 backdrop-blur-md border border-blue-500/30 p-4 rounded-xl shadow-lg w-64 transform transition-all hover:scale-105 hover:border-blue-400">
            <h3 className="text-blue-400 font-bold text-sm uppercase tracking-widest mb-3 flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
              Sector Analysis
            </h3>
            <div className="space-y-2 text-xs font-mono text-gray-300">
              <div className="flex justify-between">
                <span>System Status:</span>
                <span className="text-green-400">ONLINE</span>
              </div>
              <div className="flex justify-between">
                <span>Star Count:</span>
                <span className="text-yellow-400">{(levels?.length || 10) * 3} Est.</span>
              </div>
              <div className="flex justify-between">
                <span>Difficulty:</span>
                <span className="text-orange-400">ADAPTIVE</span>
              </div>
              <div className="mt-3 pt-2 border-t border-white/10">
                <Button 
                  size="sm" 
                  variant="outline" 
                  className="w-full border-blue-500/30 hover:bg-blue-500/20 text-blue-300 text-xs h-8"
                  onClick={() => setShowScanner(!showScanner)}
                >
                  {showScanner ? 'DEACTIVATE SCAN' : 'INITIATE SCAN'}
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Scanner Overlay */}
        {showScanner && (
          <div className="fixed inset-0 z-10 pointer-events-none overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-blue-500/50 shadow-[0_0_20px_rgba(59,130,246,1)] animate-[scan_3s_linear_infinite]"></div>
            <div className="absolute inset-0 bg-blue-500/5 mix-blend-overlay"></div>
            <div className="absolute top-4 left-4 text-blue-500 font-mono text-xs animate-pulse">
              SCANNING SECTOR... TARGET ACQUIRED
            </div>
          </div>
        )}

        {/* Header */}
        <div className="text-center py-10 space-y-4">
        <div className="inline-block p-4 rounded-full bg-blue-600/20 border border-blue-500/50 backdrop-blur-md shadow-[0_0_30px_rgba(59,130,246,0.3)] animate-float">
           <h1 className="text-4xl font-black tracking-wider uppercase text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-purple-300">
             {course?.name || 'Mission Map'}
           </h1>
        </div>
        <p className="text-gray-400 max-w-md mx-auto">Navigate through the sectors to master the skill.</p>
      </div>

      {/* 3D Map Path */}
      <div className="max-w-2xl mx-auto relative perspective-1000">
        {/* Path Line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-2 bg-gradient-to-b from-blue-600 via-purple-600 to-transparent -translate-x-1/2 rounded-full opacity-50 blur-sm"></div>

        <div className="relative space-y-16 py-10 transform-style-3d">
          {levels.map((level, index) => {
            const status = getLevelStatus(level.id, index);
            const isLeft = index % 2 === 0;
            
            return (
              <div 
                key={level.id} 
                className={`flex items-center ${isLeft ? 'justify-start' : 'justify-end'} relative group`}
              >
                {/* Connecting Line to Center */}
                <div className={`absolute top-1/2 left-1/2 w-1/2 h-1 bg-gradient-to-r from-blue-500/0 via-blue-500/50 to-blue-500/0 -translate-y-1/2 ${isLeft ? '-translate-x-full' : 'translate-x-0'}`}></div>

                <Link 
                  to={status !== 'locked' ? `${createPageUrl('LevelPlayer')}?lessonId=${level.id}` : '#'}
                  className={`
                    relative w-24 h-24 md:w-32 md:h-32 rounded-full flex items-center justify-center
                    transition-all duration-500 transform hover:scale-110 z-10
                    ${status === 'locked' ? 'grayscale opacity-70 cursor-not-allowed' : 'cursor-pointer'}
                    ${isLeft ? 'mr-auto md:ml-20' : 'ml-auto md:mr-20'}
                  `}
                >
                  {/* Outer Glow Ring */}
                  <div className={`absolute inset-0 rounded-full border-4 ${status === 'completed' ? 'border-green-500 shadow-[0_0_30px_rgba(34,197,94,0.4)]' : status === 'unlocked' ? 'border-blue-500 shadow-[0_0_30px_rgba(59,130,246,0.4)]' : 'border-gray-700'} opacity-80`}></div>
                  
                  {/* Inner Content */}
                  <div className={`
                    w-full h-full rounded-full flex flex-col items-center justify-center
                    bg-gray-900/90 backdrop-blur-md border-2 border-white/10
                    group-hover:bg-gray-800
                  `}>
                    {status === 'locked' ? (
                      <Lock className="w-8 h-8 text-gray-500" />
                    ) : status === 'completed' ? (
                      <CheckCircle className="w-10 h-10 text-green-400" />
                    ) : (
                      <span className="text-3xl font-bold text-white">{index + 1}</span>
                    )}
                  </div>

                  {/* Hover Info Card (Floating) */}
                  <div className={`
                    absolute top-0 ${isLeft ? 'left-full ml-6' : 'right-full mr-6'} 
                    w-48 p-4 rounded-xl glass-panel
                    opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none
                    translate-y-4 group-hover:translate-y-0
                  `}>
                    <h3 className="font-bold text-blue-300">{level.title}</h3>
                    <p className="text-xs text-gray-400 mt-1">{level.description}</p>
                    <div className="mt-2 flex items-center gap-1 text-yellow-400 text-xs font-bold">
                      <Star className="w-3 h-3 fill-current" />
                      <span>{level.xp_reward || 100} XP</span>
                    </div>
                  </div>

                  {/* Active Indicator Particles */}
                  {status === 'unlocked' && (
                    <div className="absolute inset-0 animate-ping rounded-full border border-blue-400 opacity-20 duration-1000"></div>
                  )}
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}