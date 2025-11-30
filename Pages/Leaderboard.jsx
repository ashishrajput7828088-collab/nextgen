import React from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Trophy, Medal, User, Crown } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function Leaderboard() {
  const { data: users, isLoading } = useQuery({
    queryKey: ['leaderboard'],
    queryFn: () => base44.entities.User.list({ sort: { xp: -1 }, limit: 50 }),
    initialData: []
  });

  // Mock data if empty
  const displayUsers = users.length > 0 ? users : Array.from({ length: 10 }).map((_, i) => ({
    id: i,
    full_name: `Cadet ${i + 1}`,
    xp: 10000 - (i * 500),
    avatar_url: null
  }));

  return (
    <div className="max-w-4xl mx-auto py-10 space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-yellow-500 to-orange-500 filter drop-shadow-lg">
          GALACTIC HALL OF FAME
        </h1>
        <p className="text-blue-200">Top cadets in the universe</p>
      </div>

      <div className="space-y-4">
        {displayUsers.map((user, index) => {
          const isTop3 = index < 3;
          return (
            <div 
              key={user.id}
              className={`
                relative flex items-center gap-6 p-4 rounded-2xl glass-panel
                transition-all duration-500 hover:scale-105
                ${isTop3 ? 'border-yellow-500/50 bg-yellow-500/5' : 'border-white/5'}
              `}
            >
              {/* Rank */}
              <div className={`
                w-12 h-12 flex items-center justify-center rounded-full font-black text-xl
                ${index === 0 ? 'bg-yellow-400 text-yellow-900 shadow-[0_0_20px_rgba(250,204,21,0.5)]' :
                  index === 1 ? 'bg-gray-300 text-gray-800 shadow-[0_0_20px_rgba(209,213,219,0.5)]' :
                  index === 2 ? 'bg-orange-400 text-orange-900 shadow-[0_0_20px_rgba(251,146,60,0.5)]' :
                  'bg-slate-800 text-gray-400'}
              `}>
                {index < 3 ? <Crown className="w-6 h-6" /> : index + 1}
              </div>

              {/* Avatar */}
              <Avatar className="h-14 w-14 ring-2 ring-white/20">
                <AvatarImage src={user.avatar_url} />
                <AvatarFallback className="bg-slate-800 text-blue-400 font-bold">
                  {user.full_name?.[0] || 'C'}
                </AvatarFallback>
              </Avatar>

              {/* Name */}
              <div className="flex-1">
                <h3 className={`text-lg font-bold ${isTop3 ? 'text-yellow-200' : 'text-white'}`}>
                  {user.full_name || 'Anonymous Cadet'}
                </h3>
                <div className="flex items-center gap-2 text-xs text-gray-400">
                  <User className="w-3 h-3" />
                  <span>Cadet Level {Math.floor(user.xp / 1000) + 1}</span>
                </div>
              </div>

              {/* XP */}
              <div className="text-right">
                <div className="font-black text-2xl text-blue-400 text-glow">
                  {user.xp.toLocaleString()}
                </div>
                <div className="text-xs text-blue-300 uppercase tracking-wider font-bold">XP Earned</div>
              </div>
              
              {/* Shine effect for top 1 */}
              {index === 0 && (
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-transparent via-white/10 to-transparent animate-shimmer pointer-events-none"></div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}