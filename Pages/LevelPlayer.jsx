import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { createPageUrl } from '../utils';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Play, Check, RotateCcw, ChevronLeft, Menu, MessageSquare, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import RobotMascot from '../components/3d/RobotMascot';

export default function LevelPlayer() {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const lessonId = searchParams.get('lessonId');

  const [code, setCode] = useState('');
  const [output, setOutput] = useState('');
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [robotMood, setRobotMood] = useState('happy');
  const [robotMessage, setRobotMessage] = useState("Let's write some code!");

  const { data: lesson, isLoading } = useQuery({
    queryKey: ['lesson', lessonId],
    queryFn: async () => {
      const res = await base44.entities.Lesson.list({ id: lessonId });
      return res[0];
    },
    enabled: !!lessonId
  });

  useEffect(() => {
    if (lesson) {
      setCode(lesson.code_template || '');
      setRobotMessage(`Welcome to Level ${lesson.order_index}! Read the instructions on the left.`);
    }
  }, [lesson]);

  const runCode = () => {
    setRobotMood('thinking');
    setRobotMessage("Analyzing your code...");
    
    setTimeout(() => {
      // Mock execution logic
      // In a real app, this would send code to a backend sandbox
      let result = "";
      let success = false;

      // Simple check: does code contain the "solution" keyword or basic logic
      // For demo, if it's the Hello World lesson, check for "print" and "Hello World"
      if (lesson?.solution && code.trim() === lesson.solution.trim()) {
        success = true;
        result = "Program executed successfully.\nOutput:\n" + (code.includes('print') ? code.match(/print\((.*?)\)/)?.[1]?.replace(/["']/g, '') : "Done");
      } else if (code.length > 10) {
        // Generic fallback success for demo if user types something substantial
        // But let's try to be smarter. If code is exactly same as template, fail.
        if (code === lesson?.code_template) {
           result = "Error: You haven't changed the code yet!";
           success = false;
        } else {
           // Allow "passing" for demo if it looks somewhat correct
           success = true;
           result = ">> Execution Complete.";
        }
      } else {
        result = "Syntax Error: Unexpected EOF while parsing";
        success = false;
      }

      setOutput(result);

      if (success) {
        setRobotMood('happy');
        setRobotMessage("Outstanding work, Cadet! System functionality restored.");
        // Confetti effect would go here
        setShowSuccessModal(true);
        // Update user progress here
      } else {
        setRobotMood('sad');
        setRobotMessage("Hmm, something is off. Check your syntax and try again!");
      }
    }, 1000);
  };

  if (isLoading || !lesson) {
    return <div className="flex items-center justify-center h-screen">Loading Mission Data...</div>;
  }

  return (
    <div className="h-[calc(100vh-80px)] flex flex-col md:flex-row gap-4 max-w-7xl mx-auto">
      {/* Left Panel: Instructions */}
      <div className="w-full md:w-1/3 flex flex-col gap-4">
        <div className="flex items-center gap-2 mb-2">
          <Link to={createPageUrl('LevelMap') + `?courseId=${lesson.course_id}`}>
            <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
              <ChevronLeft className="w-4 h-4 mr-1" /> Back
            </Button>
          </Link>
          <h2 className="font-bold text-lg truncate">{lesson.title}</h2>
        </div>

        <div className="flex-1 glass-panel rounded-2xl p-6 overflow-y-auto space-y-6">
          <div className="prose prose-invert max-w-none">
             {/* Simple Markdown Rendering */}
             {lesson.content.split('\n').map((line, i) => {
               if (line.startsWith('## ')) return <h2 key={i} className="text-xl font-bold text-blue-300 mt-4 mb-2">{line.replace('## ', '')}</h2>;
               if (line.startsWith('# ')) return <h1 key={i} className="text-2xl font-bold text-blue-400 mb-4">{line.replace('# ', '')}</h1>;
               return <p key={i} className="text-gray-300 leading-relaxed">{line}</p>;
             })}
          </div>
          
          <div className="bg-blue-900/20 border border-blue-500/30 p-4 rounded-xl">
             <h4 className="flex items-center gap-2 text-sm font-bold text-blue-300 mb-2">
               <Award className="w-4 h-4" /> Mission Reward
             </h4>
             <p className="text-xs text-gray-400">Complete this level to earn {lesson.xp_reward} XP and unlock the next sector.</p>
          </div>
        </div>
      </div>

      {/* Right Panel: Editor & Output */}
      <div className="w-full md:w-2/3 flex flex-col gap-4">
        {/* Editor Header */}
        <div className="glass-panel rounded-t-2xl p-3 flex items-center justify-between border-b-0">
           <div className="flex items-center gap-2">
             <div className="flex gap-1.5">
               <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
               <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
               <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
             </div>
             <span className="text-xs font-mono text-gray-500 ml-2">main.py</span>
           </div>
           <Button size="sm" onClick={() => setCode(lesson.code_template)} variant="ghost" className="text-xs h-7">
             <RotateCcw className="w-3 h-3 mr-1" /> Reset
           </Button>
        </div>

        {/* Code Editor */}
        <div className="flex-1 relative group">
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="w-full h-full bg-slate-950 text-gray-100 font-mono p-4 rounded-b-2xl resize-none focus:outline-none focus:ring-2 focus:ring-blue-500/50 border border-white/10 shadow-inner text-sm leading-relaxed"
            spellCheck="false"
          />
          {/* Run Button Floating */}
          <Button 
            onClick={runCode}
            className="absolute bottom-6 right-6 rounded-full px-6 h-12 bg-green-600 hover:bg-green-500 shadow-[0_0_20px_rgba(34,197,94,0.4)] hover:scale-105 transition-all duration-300 font-bold tracking-wide"
          >
            <Play className="w-5 h-5 mr-2 fill-current" />
            RUN SYSTEM
          </Button>
        </div>

        {/* Console Output */}
        <div className="h-32 glass-panel rounded-2xl p-4 font-mono text-xs overflow-y-auto border-l-4 border-blue-500 bg-black/40">
          <div className="text-gray-500 mb-1">Term: Unit-42-Console $</div>
          <pre className={`${output.includes('Error') ? 'text-red-400' : 'text-green-400'} whitespace-pre-wrap`}>
            {output || "Ready for execution..."}
          </pre>
        </div>
      </div>

      {/* Success Modal */}
      <Dialog open={showSuccessModal} onOpenChange={setShowSuccessModal}>
        <DialogContent className="bg-slate-900/95 border border-white/10 text-white sm:max-w-md">
          <DialogHeader className="flex flex-col items-center text-center">
            <div className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mb-4 shadow-[0_0_40px_rgba(234,179,8,0.4)] animate-bounce">
              <Award className="w-12 h-12 text-white" />
            </div>
            <DialogTitle className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 to-yellow-500">
              MISSION ACCOMPLISHED!
            </DialogTitle>
            <DialogDescription className="text-gray-300 text-lg mt-2">
              You've earned <span className="text-yellow-400 font-bold">+{lesson.xp_reward} XP</span> and restored the system functionality.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-center gap-4 mt-6">
             <Link to={createPageUrl('LevelMap') + `?courseId=${lesson.course_id}`}>
               <Button className="bg-blue-600 hover:bg-blue-500 w-full px-8 rounded-xl font-bold">
                 Next Mission <ArrowRight className="w-4 h-4 ml-2" />
               </Button>
             </Link>
          </div>
        </DialogContent>
      </Dialog>

      {/* Local Robot Instance for immediate feedback */}
      <RobotMascot mood={robotMood} message={robotMessage} />
    </div>
  );
}

// Helper icon
function ArrowRight(props) {
  return <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
}