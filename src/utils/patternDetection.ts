import type { DailyLog } from '../types';

export const detectPatterns = (logs: DailyLog[]): string[] => {
  if (!logs || logs.length < 3) {
    return ["Keep logging. The system needs at least 3 days of data to detect meaningful patterns."];
  }

  const patterns: string[] = [];
  const recentLogs = [...logs].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  const last3 = recentLogs.slice(0, 3);
  
  // 1. The Stoic Pattern: Low Mood, High Discipline
  const lowMoodHighDiscipline = last3.every(log => log.mood <= 5 && log.discipline >= 7);
  if (lowMoodHighDiscipline) {
    patterns.push("The Stoic Pattern: Your mood is low, but you are still executing. You are proving that your discipline does not depend on motivation.");
  }

  // 2. Burnout Warning: High Discipline, Dropping Energy
  const droppingEnergy = last3[0].energy < last3[1].energy && last3[1].energy <= last3[2].energy;
  const highDiscipline = last3.every(log => log.discipline >= 7);
  if (droppingEnergy && highDiscipline && last3[0].energy <= 4) {
    patterns.push("Burnout Warning: You are operating on pure willpower. Your energy is crashing but your discipline remains high. Schedule intentional rest.");
  }

  // 3. Distraction Cascade: Focus drops when urges are present
  const highUrgesLowFocus = last3.some(log => log.urges && log.urges.length > 10 && log.focus <= 4);
  if (highUrgesLowFocus) {
    patterns.push("Distraction Cascade: When you record strong urges, your focus shatters. Consider a dopamine detox routine to reset your baseline.");
  }

  // 4. Upward Spiral
  const upwardSpiral = last3[0].mood > last3[1].mood && last3[1].mood >= last3[2].mood;
  if (upwardSpiral) {
    patterns.push("Upward Spiral: Your mood has been consistently improving over the last 3 days. Notice what you are doing right and codify it.");
  }

  // 5. Inconsistent Execution
  const inconsistent = Math.abs(last3[0].discipline - last3[1].discipline) >= 4;
  if (inconsistent) {
    patterns.push("Inconsistent Execution: Your discipline swings wildly day to day. Focus on a smaller, undeniable daily minimum rather than heroic efforts.");
  }

  if (patterns.length === 0) {
    patterns.push("You are maintaining a stable baseline. Keep observing your inputs and outputs.");
  }

  return patterns;
};
