import type {
  UserProfile,
  InterviewSession,
  GeneratedQuestion,
  AnswerMode,
  FeedbackResult,
  SessionHistoryItem,
} from "./types";

const KEYS = {
  profile: "interviewSimulator:profile",
  session: "interviewSimulator:session",
  currentQuestion: "interviewSimulator:currentQuestion",
  lastAnswer: "interviewSimulator:lastAnswer",
  lastFeedback: "interviewSimulator:lastFeedback",
  history: "interviewSimulator:history",
} as const;

function get<T>(key: string): T | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function set<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage full or unavailable — fail silently
  }
}

function remove(key: string): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(key);
}

// Profile
export const getProfile = () => get<UserProfile>(KEYS.profile);
export const setProfile = (p: UserProfile) => set(KEYS.profile, p);
export const removeProfile = () => remove(KEYS.profile);

// Session config
export const getSession = () => get<InterviewSession>(KEYS.session);
export const setSession = (s: InterviewSession) => set(KEYS.session, s);

// Current generated question
export const getCurrentQuestion = () =>
  get<GeneratedQuestion>(KEYS.currentQuestion);
export const setCurrentQuestion = (q: GeneratedQuestion) =>
  set(KEYS.currentQuestion, q);

// Last submitted answer
export const getLastAnswer = () =>
  get<{ answer: string; mode: AnswerMode }>(KEYS.lastAnswer);
export const setLastAnswer = (a: { answer: string; mode: AnswerMode }) =>
  set(KEYS.lastAnswer, a);

// Last feedback result
export const getLastFeedback = () => get<FeedbackResult>(KEYS.lastFeedback);
export const setLastFeedback = (f: FeedbackResult) =>
  set(KEYS.lastFeedback, f);

// History
export const getHistory = (): SessionHistoryItem[] =>
  get<SessionHistoryItem[]>(KEYS.history) ?? [];

export const addToHistory = (item: SessionHistoryItem) => {
  const history = getHistory();
  const next = [item, ...history].slice(0, 20);
  set(KEYS.history, next);
};
