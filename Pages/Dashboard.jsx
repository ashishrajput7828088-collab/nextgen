import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { User, Settings, Zap, Flame, Gift, Share2, Copy, Users, Shield, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

export default function Dashboard() {
  const [chestOpened, setChestOpened] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  const { data: user } = useQuery({
    queryKey: ['user'],
    queryFn: () => base44.auth.me(),
  });

  const handleOpenChest = () => {
    setChestOpened(true);
    // Add rewards logic here
  };

  const stats = [
    { label: 'Total XP', value: user?.xp || 0, icon: Zap, color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
    { label: 'Day Streak', value: user?.streak || 0, icon: Flame, color: 'text-orange-500', bg: 'bg-orange-500/10' },
    { label: 'Current Level', value: Math.floor((user?.xp || 0) / 1000) + 1, icon: Shield, color: 'text-blue-400', bg: 'bg-blue-400/10' },
  ];

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Profile Header */}
      <div className="glass-panel p-8 rounded-3xl flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-blue-600/20 to-purple-600/20 -z-10"></div>
        
        <div className="relative">
          <div className="w-32 h-32 rounded-full p-1 bg-gradient-to-br from-blue-400 to-purple-500 animate-pulse-slow">
            <Avatar className="w-full h-full border-4 border-black">
              <AvatarImage src={user?.avatar_url} />
              <AvatarFallback className="bg-slate-900 text-3xl font-bold text-white">
                {user?.full_name?.[0] || 'C'}
              </AvatarFallback>
            </Avatar>
          </div>
          <div className="absolute bottom-0 right-0 bg-blue-600 text-white text-xs font-bold px-3 py-1 rounded-full border-2 border-black">
            Lvl {Math.floor((user?.xp || 0) / 1000) + 1}
          </div>
        </div>

        <div className="flex-1 text-center md:text-left space-y-2">
          <h1 className="text-3xl font-bold text-white">{user?.full_name || 'Cadet'}</h1>
          <p className="text-gray-400 flex items-center justify-center md:justify-start gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-green-500"></span>
            Online • Ready for mission
          </p>
          <div className="flex items-center justify-center md:justify-start gap-4 pt-2">
             <Button variant="outline" size="sm" className="rounded-full border-white/10 hover:bg-white/10">
               <Settings className="w-4 h-4 mr-2" /> Settings
             </Button>
             <Button variant="outline" size="sm" className="rounded-full border-white/10 hover:bg-white/10">
               <Share2 className="w-4 h-4 mr-2" /> Share Profile
             </Button>
          </div>
        </div>

        {/* Daily Chest */}
        <div className="relative w-full md:w-64 p-6 bg-slate-800/50 rounded-2xl border border-white/5 text-center group hover:bg-slate-800/80 transition-all cursor-pointer" onClick={handleOpenChest}>
           {!chestOpened ? (
             <>
               <Gift className="w-12 h-12 mx-auto text-yellow-400 mb-2 animate-bounce" />
               <h3 className="font-bold text-yellow-200">Daily Reward</h3>
               <p className="text-xs text-gray-400">Tap to open!</p>
               <div className="absolute inset-0 bg-yellow-400/10 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity animate-pulse"></div>
             </>
           ) : (
             <div className="animate-in zoom-in duration-300">
               <div className="text-3xl font-bold text-yellow-400 mb-1">+50 XP</div>
               <p className="text-xs text-green-400 font-bold">Claimed!</p>
             </div>
           )}
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <Card key={i} className="glass-panel border-0 bg-slate-900/50">
            <CardContent className="p-6 flex items-center gap-4">
              <div className={`p-4 rounded-2xl ${stat.bg}`}>
                <stat.icon className={`w-8 h-8 ${stat.color}`} />
              </div>
              <div>
                <p className="text-sm text-gray-400 font-medium">{stat.label}</p>
                <h3 className="text-2xl font-black text-white">{stat.value}</h3>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Dashboard Content */}
      <Tabs defaultValue="overview" className="w-full" onValueChange={setActiveTab}>
        <TabsList className="bg-slate-900/50 p-1 rounded-xl border border-white/5">
          <TabsTrigger value="overview" className="rounded-lg data-[state=active]:bg-blue-600 data-[state=active]:text-white">Overview</TabsTrigger>
          <TabsTrigger value="badges" className="rounded-lg data-[state=active]:bg-blue-600 data-[state=active]:text-white">Badges</TabsTrigger>
          <TabsTrigger value="friends" className="rounded-lg data-[state=active]:bg-blue-600 data-[state=active]:text-white">Friends</TabsTrigger>
        </TabsList>
        
        <div className="mt-6">
          <TabsContent value="overview" className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
             <h3 className="text-xl font-bold mb-4">Recent Activity</h3>
             <div className="glass-panel p-8 rounded-2xl text-center text-gray-400">
               No recent missions. Go to the Star Map to start coding!
             </div>
          </TabsContent>

          <TabsContent value="badges" className="animate-in fade-in slide-in-from-bottom-4">
             <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                  <div key={i} className="group relative aspect-square glass-panel rounded-3xl flex flex-col items-center justify-center p-4 hover:bg-white/10 transition-all hover:scale-105 cursor-pointer perspective-1000">
                     <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-yellow-400 to-orange-500 shadow-[0_0_30px_rgba(234,179,8,0.3)] flex items-center justify-center mb-4 group-hover:rotate-y-12 transition-transform duration-500">
                        <Award className="w-10 h-10 text-white" />
                     </div>
                     <h4 className="font-bold text-sm text-center">Badge Name {i}</h4>
                     <p className="text-xs text-gray-500 mt-1">Locked</p>
                     
                     <div className="absolute inset-0 bg-black/60 backdrop-blur-sm rounded-3xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="text-center">
                          <p className="text-xs font-bold mb-2">Requirements:</p>
                          <Badge variant="outline" className="border-white/20">Complete Level {i*5}</Badge>
                        </div>
                     </div>
                  </div>
                ))}
             </div>
          </TabsContent>

          <TabsContent value="friends" className="animate-in fade-in slide-in-from-bottom-4">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Friend List */}
                <div className="glass-panel p-6 rounded-3xl space-y-6">
                   <h3 className="text-xl font-bold flex items-center gap-2">
                     <Users className="w-5 h-5 text-blue-400" /> Your Squad
                   </h3>
                   <div className="space-y-4">
                      <div className="text-gray-400 text-center py-8">No friends added yet.</div>
                   </div>
                </div>

                {/* Add Friend */}
                <div className="glass-panel p-6 rounded-3xl space-y-6 h-fit">
                   <h3 className="text-xl font-bold flex items-center gap-2">
                     <Share2 className="w-5 h-5 text-green-400" /> Invite Cadets
                   </h3>
                   <div className="bg-slate-950 p-4 rounded-xl border border-white/10 flex items-center justify-between">
                      <code className="text-blue-400 font-mono font-bold">CADET-{Math.floor(Math.random()*10000)}</code>
                      <Button size="icon" variant="ghost" className="text-gray-400 hover:text-white">
                        <Copy className="w-4 h-4" />
                      </Button>
                   </div>
                   <p className="text-sm text-gray-400">Share your code with friends to add them to your squad.</p>
                   <div className="flex gap-2">
                      <input className="flex-1 bg-slate-800 border border-white/10 rounded-lg px-4 text-sm" placeholder="Enter friend code..." />
                      <Button>Add</Button>
                   </div>
                </div>
             </div>
          </TabsContent>
        </div>
      </Tabs>
    </div>
  );
}