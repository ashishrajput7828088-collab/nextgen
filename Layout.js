import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { createPageUrl } from './utils';
import { base44 } from '@/api/base44Client';
import { Home, Map, User, Trophy, LogOut, Menu, X } from 'lucide-react';
import ThreeBackground from './Components/3D/ThreeBackground';
import RobotMascot from './Components/3D/RobotMascot';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function Layout({ children, currentPageName }) {
  const location = useLocation();
  const [user, setUser] = React.useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const fetchUser = async () => {
      try {
        const userData = await base44.auth.me();
        setUser(userData);
      } catch (e) {
        // Not logged in
      }
    };
    fetchUser();
  }, []);

  const navItems = [
    { name: 'Mission Control', icon: Home, page: 'Home' },
    { name: 'Star Map', icon: Map, page: 'LevelMap' },
    { name: 'Hall of Fame', icon: Trophy, page: 'Leaderboard' },
    { name: 'Cadet Profile', icon: User, page: 'Dashboard' },
  ];

  const handleLogout = async () => {
    await base44.auth.logout();
  };

  return (
    <div className="min-h-screen font-sans text-slate-900 overflow-x-hidden">
      <ThreeBackground />

      {/* Top Navigation Bar */}
      <nav className="fixed top-0 w-full z-40 border-b border-white/20 glass-panel h-16 bg-white/70">
        <div className="max-w-7xl mx-auto px-4 h-full flex items-center justify-between">
          <div className="flex items-center gap-2">
             <Link to={createPageUrl('Home')} className="flex items-center gap-2 group">
               <div className="w-10 h-10 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20 group-hover:scale-110 transition-transform duration-300">
                 <span className="text-xl font-bold">N</span>
               </div>
               <span className="font-bold text-xl tracking-wider bg-clip-text text-transparent bg-gradient-to-r from-blue-900 to-blue-600">
                 NextGen
               </span>
             </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {navItems.map((item) => {
              const isActive = currentPageName === item.page;
              return (
                <Link 
                  key={item.name} 
                  to={createPageUrl(item.page)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 hover:bg-black/5 ${isActive ? 'bg-blue-100/50 text-blue-600 shadow-[0_0_15px_rgba(59,130,246,0.1)]' : 'text-gray-500'}`}
                >
                  <item.icon className={`w-4 h-4 ${isActive ? 'animate-pulse' : ''}`} />
                  <span className="text-sm font-medium">{item.name}</span>
                </Link>
              );
            })}
          </div>

          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-3">
                 <div className="flex flex-col items-end">
                   <span className="text-xs text-gray-400">Cadet</span>
                   <span className="text-sm font-bold text-blue-400">{user.full_name || user.email.split('@')[0]}</span>
                 </div>
                 <Avatar className="h-9 w-9 ring-2 ring-blue-500/50">
                    <AvatarImage src={user.avatar_url} />
                    <AvatarFallback className="bg-blue-900 text-blue-200">
                      {user.full_name?.[0] || user.email[0].toUpperCase()}
                    </AvatarFallback>
                 </Avatar>
                 <Button variant="ghost" size="icon" onClick={handleLogout} className="text-gray-400 hover:text-red-400">
                   <LogOut className="w-4 h-4" />
                 </Button>
              </div>
            ) : (
              <Button onClick={() => base44.auth.redirectToLogin()} className="bg-blue-600 hover:bg-blue-700 text-white rounded-full px-6 shadow-lg shadow-blue-600/20 hover:shadow-blue-600/40 transition-all duration-300">
                Login
              </Button>
            )}
          </div>

          {/* Mobile Menu */}
          {/* Footer Link to Credits (Hidden in mobile menu usually, but I'll add it here for visibility) */}
          <div className="hidden md:flex">
            <Link to={createPageUrl('Credits')} className="text-xs text-gray-600 hover:text-blue-400 transition-colors ml-4">
              Credits
            </Link>
          </div>

          <div className="md:hidden">
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-slate-900/95 border-l border-white/10 text-white">
                <div className="flex flex-col gap-6 mt-10">
                  {navItems.map((item) => (
                    <Link 
                      key={item.name} 
                      to={createPageUrl(item.page)}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-4 text-lg font-medium p-2 hover:bg-white/10 rounded-lg"
                    >
                      <item.icon className="w-6 h-6 text-blue-400" />
                      {item.name}
                    </Link>
                  ))}
                  {user ? (
                     <Button onClick={handleLogout} variant="destructive" className="mt-4">
                       Logout
                     </Button>
                  ) : (
                    <Button onClick={() => base44.auth.redirectToLogin()} className="bg-blue-600 mt-4">
                      Login
                    </Button>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-20 pb-20 px-4 md:px-8 max-w-7xl mx-auto animate-in fade-in duration-500 slide-in-from-bottom-4">
        {children}
      </main>

      {/* Persistent Robot Mascot */}
      <RobotMascot 
        message={
          currentPageName === 'Home' ? "Welcome back to base, Cadet! Ready for your next mission?" :
          currentPageName === 'LevelMap' ? "Select a sector to explore!" :
          currentPageName === 'LevelPlayer' ? "I'm here to help if you get stuck!" :
          "Systems operational."
        }
      />
    </div>
  );
}