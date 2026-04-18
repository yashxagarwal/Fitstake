import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, CheckCircle2, XCircle, TrendingUp, Target } from 'lucide-react';
import { Button } from './ui/Button';
import { AnimatedNumber } from './ui/AnimatedNumber';
import { easings, cn, DAILY_TASKS } from '../utils';
import { AppState } from '../types';

interface DashboardProps {
  state: AppState;
  onCheckIn: () => void;
  onMissDay: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ state, onCheckIn, onMissDay }) => {
  const [isCheckingIn, setIsCheckingIn] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setIsCheckingIn(true);
      // Simulate upload and verification
      setTimeout(() => {
        setIsCheckingIn(false);
        onCheckIn();
      }, 1200);
    }
  };

  const triggerCamera = () => {
    fileInputRef.current?.click();
  };

  const todayStatus = state.history[state.currentDay];
  const isCompleted = state.currentDay >= state.goalDays;
  const currentTask = DAILY_TASKS[state.currentDay % DAILY_TASKS.length];

  // Stagger variants for dashboard elements
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 12, scale: 0.98 },
    show: { opacity: 1, y: 0, scale: 1, transition: { ease: easings.out, duration: 0.4 } }
  };

  return (
    <div className="min-h-screen bg-zinc-950 pb-96 text-white">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="max-w-md mx-auto p-6 space-y-8 pt-12"
      >
        {/* Header / Balance */}
        <motion.div variants={itemVariants} className="text-center space-y-4 relative">
          <p className="text-sm font-bold text-zinc-500 uppercase tracking-widest relative z-10">Current Value</p>
          <h1 className="text-7xl font-extrabold tracking-tighter relative z-10">
            <AnimatedNumber value={state.balance} />
          </h1>
          <div className="flex items-center justify-center gap-1.5 text-sm font-bold text-green-400 bg-green-400/10 border border-green-400/20 w-fit mx-auto px-4 py-1.5 rounded-full relative z-10">
            <TrendingUp className="w-4 h-4" />
            <span>+22% p.a. active</span>
          </div>
        </motion.div>

        {/* Calendar Grid */}
        <motion.div variants={itemVariants} className="bg-zinc-900 p-6 rounded-[2rem] shadow-xl border border-zinc-800">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-white text-lg">Progress</h3>
            <span className="text-sm font-bold text-zinc-500 bg-zinc-950 px-3 py-1 rounded-full border border-zinc-800">
              {state.currentDay} / {state.goalDays} days
            </span>
          </div>
          
          <div className="grid grid-cols-7 gap-2.5">
            {state.history.map((status, index) => {
              const isToday = index === state.currentDay;
              
              return (
                <div 
                  key={index}
                  className="relative aspect-square flex items-center justify-center"
                >
                  <motion.div
                    initial={false}
                    animate={{
                      scale: isToday ? 1.1 : 1,
                      backgroundColor: status === 'success' ? '#4ade80' : status === 'missed' ? '#f87171' : '#18181b',
                      borderColor: isToday ? '#ffffff' : 'transparent'
                    }}
                    transition={{ duration: 0.2 }}
                    className={cn(
                      "w-full h-full rounded-xl border-2 flex items-center justify-center transition-colors",
                      status === 'pending' && !isToday && "opacity-40"
                    )}
                  >
                    {status === 'success' && <CheckCircle2 className="w-5 h-5 text-zinc-950" />}
                    {status === 'missed' && <XCircle className="w-5 h-5 text-zinc-950" />}
                    {status === 'pending' && <span className={cn("text-xs font-bold", isToday ? "text-white" : "text-zinc-500")}>{index + 1}</span>}
                  </motion.div>
                  {isToday && (
                    <motion.div 
                      layoutId="today-indicator"
                      className="absolute -bottom-4 w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]"
                    />
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Action Area */}
        <motion.div variants={itemVariants} className="space-y-4">
          {!isCompleted ? (
            <>
              <input 
                type="file" 
                accept="image/*" 
                capture="environment"
                className="hidden" 
                ref={fileInputRef}
                onChange={handleFileChange}
              />
              
              <AnimatePresence mode="wait">
                {todayStatus === 'pending' ? (
                  <motion.div
                    key="pending"
                    initial={{ opacity: 0, y: 100 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 100 }}
                    transition={{ type: "spring", damping: 25, stiffness: 200 }}
                    className="fixed bottom-6 left-6 right-6 max-w-md mx-auto z-50"
                  >
                    <div className="bg-zinc-900 border border-zinc-800 rounded-[2.5rem] p-6 space-y-6 shadow-[0_20px_50px_rgba(0,0,0,0.5)] relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 blur-3xl rounded-full pointer-events-none" />
                      
                      <div className="space-y-2 relative z-10">
                        <div className="flex items-center gap-2 text-zinc-400 mb-1">
                          <Target className="w-4 h-4" />
                          <p className="text-xs font-bold uppercase tracking-widest">Today's Mission</p>
                        </div>
                        <p className="text-xl font-bold text-white leading-tight">{currentTask}</p>
                      </div>

                      <Button 
                        size="lg" 
                        className="w-full h-16 text-lg relative z-10 rounded-3xl"
                        onClick={triggerCamera}
                        isLoading={isCheckingIn}
                      >
                        <Camera className="w-6 h-6 mr-2" />
                        Open Camera
                      </Button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="done"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ 
                      opacity: 1, 
                      scale: 1,
                      boxShadow: todayStatus === 'success' ? [
                        "0 0 0px rgba(74, 222, 128, 0)",
                        "0 0 40px rgba(74, 222, 128, 0.2)",
                        "0 0 0px rgba(74, 222, 128, 0)"
                      ] : "none"
                    }}
                    transition={{ 
                      duration: 0.5,
                      boxShadow: { repeat: Infinity, duration: 2 }
                    }}
                    className={cn(
                      "rounded-[2rem] p-8 flex flex-col items-center justify-center gap-4 text-center font-medium border relative overflow-hidden",
                      todayStatus === 'success' 
                        ? "bg-green-500/10 border-green-500/20 text-green-400" 
                        : "bg-red-500/10 border-red-500/20 text-red-400"
                    )}
                  >
                    {todayStatus === 'success' && (
                      <motion.div 
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1.5, opacity: 0.15 }}
                        className="absolute inset-0 bg-green-400 blur-3xl rounded-full"
                      />
                    )}
                    
                    {todayStatus === 'success' ? (
                      <>
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", damping: 12 }}
                        >
                          <CheckCircle2 className="w-12 h-12 mb-1" />
                        </motion.div>
                        <div className="space-y-1">
                          <span className="text-xl font-bold block">Mission accomplished.</span>
                          <span className="text-sm opacity-80">Interest earned for today!</span>
                        </div>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-12 h-12 mb-1" />
                        <div className="space-y-1">
                          <span className="text-xl font-bold block">Mission failed.</span>
                          <span className="text-sm opacity-80">5% deducted from your stake.</span>
                        </div>
                      </>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Debug Actions */}
              <div className="pt-8 border-t border-zinc-800/50 mt-8">
                <p className="text-xs text-zinc-600 mb-4 text-center uppercase tracking-widest font-bold">Simulation Controls</p>
                <div className="flex gap-3">
                  <Button variant="secondary" size="sm" className="flex-1" onClick={onMissDay} disabled={todayStatus !== 'pending'}>
                    Simulate Miss
                  </Button>
                  <Button variant="secondary" size="sm" className="flex-1" onClick={() => {
                    if (todayStatus !== 'pending') onCheckIn();
                  }} disabled={todayStatus === 'pending'}>
                    Next Day
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white text-zinc-950 p-8 rounded-[2rem] text-center space-y-5 shadow-[0_0_40px_rgba(255,255,255,0.1)]"
            >
              <div className="w-20 h-20 bg-green-400 rounded-full flex items-center justify-center mx-auto mb-2 shadow-[0_0_20px_rgba(74,222,128,0.4)]">
                <CheckCircle2 className="w-10 h-10 text-zinc-950" />
              </div>
              <h3 className="text-3xl font-extrabold tracking-tight">Challenge Complete!</h3>
              <p className="text-zinc-600 font-medium">You've built a solid habit and earned interest on your stake.</p>
              <Button variant="primary" className="w-full mt-4 text-lg h-14 bg-zinc-950 text-white hover:bg-zinc-800">
                Withdraw Funds
              </Button>
            </motion.div>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
};
