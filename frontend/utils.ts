import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

// Emil's recommended easings
export const easings = {
  out: [0.23, 1, 0.32, 1],
  inOut: [0.77, 0, 0.175, 1],
};

export const DAILY_TASKS = [
  "Take a selfie at the gym entrance",
  "Show us your 3 pushups",
  "Flex your biceps in the mirror",
  "Snap a picture of your dumbbells",
  "Show us the treadmill console",
  "Post-workout sweaty selfie",
  "Picture of your water bottle at the gym",
  "Show us your stretching routine",
  "Snap the heaviest weight you lifted today",
  "Picture of the gym clock showing you made it"
];
