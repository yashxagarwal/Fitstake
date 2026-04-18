export type ViewState = 'onboarding' | 'goal' | 'dashboard';

export type DayStatus = 'pending' | 'success' | 'missed';

export interface AppState {
  view: ViewState;
  goalDays: number;
  pledgeAmount: number;
  currentDay: number;
  balance: number;
  history: DayStatus[];
}
