export type QuestionType = "behavioral" | "case" | "situational";
export type Difficulty = "easy" | "medium" | "hard";
export type AnswerMode = "text" | "multiple-choice";

export interface UserProfile {
  name: string;
  industry: string;
  currentRole: string;
  yearsExperience: number;
  targetRole: string;
  careerGoals: string;
  skills: string; // comma-separated
  updatedAt: string; // ISO timestamp
}

export interface InterviewSession {
  questionType: QuestionType;
  difficulty: Difficulty;
  jobDescription?: string;
  createdAt: string;
}

export interface GeneratedQuestion {
  question: string;
  questionType: QuestionType;
  difficulty: Difficulty;
  choices: [string, string, string, string];
}

export interface STARComponent {
  present: boolean;
  note: string;
}

export interface STARBreakdown {
  situation: STARComponent;
  task: STARComponent;
  action: STARComponent;
  result: STARComponent;
}

export interface FeedbackResult {
  score: number; // 1-10
  strengths: string[];
  improvements: string[];
  starBreakdown: STARBreakdown | null;
  idealAnswer: string;
}

export interface GenerateQuestionRequest {
  profile: UserProfile;
  questionType: QuestionType;
  difficulty: Difficulty;
  jobDescription?: string;
}

export interface GenerateFeedbackRequest {
  profile: UserProfile;
  question: string;
  questionType: QuestionType;
  difficulty: Difficulty;
  answer: string;
  answerMode: AnswerMode;
  jobDescription?: string;
}

export interface SessionHistoryItem {
  id: string;
  date: string;
  questionType: QuestionType;
  difficulty: Difficulty;
  question: string;
  answer: string;
  score: number;
}
