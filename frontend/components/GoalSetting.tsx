import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import { Button } from './ui/Button';
import { formatCurrency, easings } from '../utils';

interface GoalSettingProps {
  onComplete: (days: number, amount: number) => void;
}

export const GoalSetting: React.FC<GoalSettingProps> = ({ onComplete }) => {
  const [days, setDays] = useState(30);
  const [isPaying, setIsPaying] = useState(false);
  
  // ₹100 per day base calculation
  const amount = days * 100;
  // 22% interest calculation for the period
  const projectedReturn = amount + (amount * 0.22 * (days / 365));

  const handlePay = () => {
    setIsPaying(true);
    // Simulate payment processing
    setTimeout(() => {
      onComplete(days, amount);
    }, 800);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-zinc-950">
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, ease: easings.out }}
        className="max-w-md w-full space-y-10"
      >
        <div className="space-y-2 text-center">
          <h2 className="text-4xl font-extrabold tracking-tighter text-white">Set your goal</h2>
          <p className="text-zinc-400 font-medium">Choose how many days you want to commit to the gym.</p>
        </div>

        <div className="bg-zinc-900 p-8 rounded-[2rem] shadow-2xl border border-zinc-800 space-y-8 relative overflow-hidden">
          {/* Subtle glow inside card */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-32 bg-white/5 blur-3xl pointer-events-none" />

          <div className="space-y-6 relative z-10">
            <div className="flex justify-between items-end">
              <span className="text-sm font-bold text-zinc-500 uppercase tracking-widest">Commitment</span>
              <span className="text-5xl font-extrabold text-white tracking-tighter">{days} <span className="text-2xl text-zinc-500 font-bold">days</span></span>
            </div>
            
            <div className="relative pt-4 pb-2">
              <input
                type="range"
                min="10"
                max="90"
                step="5"
                value={days}
                onChange={(e) => setDays(parseInt(e.target.value))}
                className="w-full"
              />
            </div>
            <div className="flex justify-between text-xs text-zinc-500 font-bold tracking-wider">
              <span>10 DAYS</span>
              <span>90 DAYS</span>
            </div>
          </div>

          <div className="h-px w-full bg-zinc-800 relative z-10" />

          <div className="space-y-4 relative z-10">
            <div className="flex justify-between items-center">
              <span className="text-zinc-400 font-medium">Pledge Amount</span>
              <span className="text-2xl font-bold text-white">{formatCurrency(amount)}</span>
            </div>
            <div className="flex justify-between items-center p-5 bg-zinc-950 rounded-2xl border border-zinc-800/50">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-green-400" />
                <span className="text-sm font-bold text-zinc-300">Projected Return (22% p.a.)</span>
              </div>
              <span className="text-xl font-extrabold text-green-400">{formatCurrency(projectedReturn)}</span>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <Button 
            size="lg" 
            className="w-full text-lg" 
            onClick={handlePay}
            isLoading={isPaying}
          >
            Pay {formatCurrency(amount)} to Start
          </Button>
          <p className="text-xs text-center text-zinc-500 font-medium leading-relaxed px-4">
            Secure payment powered by Stable Money. You can withdraw your initial deposit + interest upon successful completion.
          </p>
        </div>
      </motion.div>
    </div>
  );
};
