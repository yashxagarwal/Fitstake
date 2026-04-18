import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, TrendingUp, Activity } from 'lucide-react';
import { Button } from './ui/Button';
import { easings } from '../utils';

interface OnboardingProps {
  onNext: () => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ onNext }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden bg-zinc-950">
      {/* Subtle background decoration */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-green-500/10 rounded-full blur-[100px] -z-10 pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: easings.out }}
        className="max-w-md w-full flex flex-col items-center text-center space-y-8"
      >
        <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center shadow-[0_0_40px_rgba(255,255,255,0.2)] mb-4">
          <Activity className="w-10 h-10 text-zinc-950" />
        </div>

        <div className="space-y-4">
          <h1 className="text-5xl font-extrabold tracking-tighter text-white leading-[1.1]">
            Progressive overload<br />for you & your finances.
          </h1>
          <p className="text-lg text-zinc-400 leading-relaxed font-medium">
            Stake your commitment, build the habit, and earn interest.
          </p>
        </div>

        <div className="w-full pt-8">
          <Button size="lg" className="w-full group text-lg" onClick={onNext}>
            Start your journey
            <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-200 ease-out-emil" />
          </Button>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="absolute bottom-10 flex flex-col items-center gap-3"
      >
        <p className="text-xs text-zinc-500 font-bold uppercase tracking-widest">In collaboration with</p>
        <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-2xl border border-white/10">
          <img src="/assets/stablemoney.png" alt="Stable Money" className="h-5 w-auto" />
          <span className="text-sm font-bold text-white tracking-tight">Stable Money</span>
        </div>
      </motion.div>
    </div>
  );
};
