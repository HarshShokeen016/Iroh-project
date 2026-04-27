import type { DailyLog, MentorMessage, UserPreferences, IdentityStatement, ChakraAssessment, CrisisLog, RoutineCompletion } from '../types';

const STORAGE_KEYS = {
  DAILY_LOGS: 'iroh_daily_logs',
  MENTOR_MESSAGES: 'iroh_mentor_messages',
  PREFERENCES: 'iroh_preferences',
  IDENTITY_STATEMENTS: 'iroh_identity_statements',
  CHAKRA_ASSESSMENTS: 'iroh_chakra_assessments',
  CRISIS_LOGS: 'iroh_crisis_logs',
  ROUTINE_COMPLETIONS: 'iroh_routine_completions',
};

// --- Daily Logs ---
export const getDailyLogs = (): DailyLog[] => {
  const data = localStorage.getItem(STORAGE_KEYS.DAILY_LOGS);
  return data ? JSON.parse(data) : [];
};

export const saveDailyLog = (log: DailyLog): void => {
  const logs = getDailyLogs();
  const existingIndex = logs.findIndex((l) => l.date === log.date);
  if (existingIndex >= 0) {
    logs[existingIndex] = log;
  } else {
    logs.push(log);
  }
  logs.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  localStorage.setItem(STORAGE_KEYS.DAILY_LOGS, JSON.stringify(logs));
};

export const getDailyLogByDate = (date: string): DailyLog | undefined => {
  const logs = getDailyLogs();
  return logs.find((l) => l.date === date);
};

// --- Mentor Messages ---
export const getMentorMessages = (): MentorMessage[] => {
  const data = localStorage.getItem(STORAGE_KEYS.MENTOR_MESSAGES);
  return data ? JSON.parse(data) : [];
};

export const saveMentorMessage = (message: MentorMessage): void => {
  const messages = getMentorMessages();
  messages.push(message);
  localStorage.setItem(STORAGE_KEYS.MENTOR_MESSAGES, JSON.stringify(messages));
};

export const clearMentorMessages = (): void => {
  localStorage.removeItem(STORAGE_KEYS.MENTOR_MESSAGES);
};

// --- Chakra Assessments ---
export const getChakraAssessments = (): ChakraAssessment[] => {
  const data = localStorage.getItem(STORAGE_KEYS.CHAKRA_ASSESSMENTS);
  return data ? JSON.parse(data) : [];
};

export const saveChakraAssessment = (assessment: ChakraAssessment): void => {
  const assessments = getChakraAssessments();
  const existingIndex = assessments.findIndex((a) => a.date === assessment.date);
  if (existingIndex >= 0) {
    assessments[existingIndex] = assessment;
  } else {
    assessments.push(assessment);
  }
  assessments.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  localStorage.setItem(STORAGE_KEYS.CHAKRA_ASSESSMENTS, JSON.stringify(assessments));
};

export const getLatestChakraAssessment = (): ChakraAssessment | undefined => {
  const assessments = getChakraAssessments();
  return assessments.length > 0 ? assessments[0] : undefined;
};

// --- Identity Statements ---
export const getIdentityStatements = (): IdentityStatement[] => {
  const data = localStorage.getItem(STORAGE_KEYS.IDENTITY_STATEMENTS);
  return data ? JSON.parse(data) : [];
};

export const saveIdentityStatement = (statement: IdentityStatement): void => {
  const statements = getIdentityStatements();
  const existingIndex = statements.findIndex((s) => s.id === statement.id);
  if (existingIndex >= 0) {
    statements[existingIndex] = statement;
  } else {
    statements.push(statement);
  }
  localStorage.setItem(STORAGE_KEYS.IDENTITY_STATEMENTS, JSON.stringify(statements));
};

export const deleteIdentityStatement = (id: string): void => {
  const statements = getIdentityStatements();
  const filtered = statements.filter((s) => s.id !== id);
  localStorage.setItem(STORAGE_KEYS.IDENTITY_STATEMENTS, JSON.stringify(filtered));
};

// --- Crisis Logs ---
export const getCrisisLogs = (): CrisisLog[] => {
  const data = localStorage.getItem(STORAGE_KEYS.CRISIS_LOGS);
  return data ? JSON.parse(data) : [];
};

export const saveCrisisLog = (log: CrisisLog): void => {
  const logs = getCrisisLogs();
  logs.push(log);
  logs.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  localStorage.setItem(STORAGE_KEYS.CRISIS_LOGS, JSON.stringify(logs));
};

// --- Routine Completions ---
export const getRoutineCompletions = (): RoutineCompletion[] => {
  const data = localStorage.getItem(STORAGE_KEYS.ROUTINE_COMPLETIONS);
  return data ? JSON.parse(data) : [];
};

export const saveRoutineCompletion = (completion: RoutineCompletion): void => {
  const completions = getRoutineCompletions();
  completions.push(completion);
  localStorage.setItem(STORAGE_KEYS.ROUTINE_COMPLETIONS, JSON.stringify(completions));
};

// --- Preferences ---
export const getPreferences = (): UserPreferences => {
  const defaultPrefs: UserPreferences = {
    theme: 'system',
    onboardingCompleted: false,
  };
  const data = localStorage.getItem(STORAGE_KEYS.PREFERENCES);
  return data ? { ...defaultPrefs, ...JSON.parse(data) } : defaultPrefs;
};

export const savePreferences = (prefs: Partial<UserPreferences>): void => {
  const current = getPreferences();
  localStorage.setItem(STORAGE_KEYS.PREFERENCES, JSON.stringify({ ...current, ...prefs }));
};
