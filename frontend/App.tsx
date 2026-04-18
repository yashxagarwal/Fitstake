import React, { useState, useCallback } from 'react';
import { Onboarding } from './components/Onboarding';
import { GoalSetting } from './components/GoalSetting';
import { Dashboard } from './components/Dashboard';
import { AppState, DayStatus } from './types';
import { AnimatePresence, motion } from 'framer-motion';
import { easings } from './utils';

export default function App() {
  const [state, setState] = useState<AppState>({
    view: 'onboarding',
    goalDays: 30,
    pledgeAmount: 0,
    currentDay: 0,
    balance: 0,
    history: [],
  });

  const handleOnboardingNext = useCallback(() => {
    setState(prev => ({ ...prev, view: 'goal' }));
  }, []);

  const handleGoalComplete = useCallback((days: number, amount: number) => {
    setState(prev => ({
      ...prev,
      view: 'dashboard',
      goalDays: days,
      pledgeAmount: amount,
      balance: amount,
      history: Array(days).fill('pending'),
      currentDay: 0,
    }));
  }, []);

  const handleCheckIn = useCallback(() => {
    setState(prev => {
      if (prev.currentDay >= prev.goalDays) return prev;

      const newHistory = [...prev.history];
      
      // If we are just advancing the day (simulation hack)
      if (newHistory[prev.currentDay] !== 'pending') {
         return {
           ...prev,
           currentDay: prev.currentDay + 1
         }
      }

      newHistory[prev.currentDay] = 'success';
      
      // Calculate daily return + interest
      // Interest: 22% p.a. on the daily amount
      const dailyInterest = prev.pledgeAmount * 0.22 * (1 / 365);
      
      return {
        ...prev,
        history: newHistory,
        balance: prev.balance + dailyInterest,
      };
    });
  }, []);

  const handleMissDay = useCallback(() => {
    setState(prev => {
      if (prev.currentDay >= prev.goalDays) return prev;
      if (prev.history[prev.currentDay] !== 'pending') return prev;

      const newHistory = [...prev.history];
      newHistory[prev.currentDay] = 'missed';
      
      // Deduct 5% of total pledge amount
      const deduction = prev.pledgeAmount * 0.05;
      
      return {
        ...prev,
        history: newHistory,
        balance: Math.max(0, prev.balance - deduction),
      };
    });
  }, []);

  // Page transition variants
  const pageVariants = {
    initial: { opacity: 0, y: 16, scale: 0.98 },
    animate: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: easings.out } },
    exit: { opacity: 0, y: -16, scale: 0.98, transition: { duration: 0.3, ease: easings.inOut } }
  };

  return (
    <div className="w-full min-h-screen bg-zinc-950 text-white font-sans selection:bg-zinc-800">
      <AnimatePresence mode="wait">
        {state.view === 'onboarding' && (
          <motion.div key="onboarding" variants={pageVariants} initial="initial" animate="animate" exit="exit" className="h-full">
            <Onboarding onNext={handleOnboardingNext} />
          </motion.div>
        )}
        
        {state.view === 'goal' && (
          <motion.div key="goal" variants={pageVariants} initial="initial" animate="animate" exit="exit" className="h-full">
            <GoalSetting onComplete={handleGoalComplete} />
          </motion.div>
        )}
        
        {state.view === 'dashboard' && (
          <motion.div key="dashboard" variants={pageVariants} initial="initial" animate="animate" exit="exit" className="h-full">
            <Dashboard 
              state={state} 
              onCheckIn={handleCheckIn} 
              onMissDay={handleMissDay} 
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
