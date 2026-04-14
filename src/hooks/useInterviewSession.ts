"use client";

import { useState, useEffect, useCallback } from "react";
import {
  getSession,
  setSession,
  getCurrentQuestion,
  setCurrentQuestion,
  getLastAnswer,
  setLastAnswer,
  getLastFeedback,
  setLastFeedback,
} from "@/lib/localStorage";
import type {
  InterviewSession,
  GeneratedQuestion,
  FeedbackResult,
  AnswerMode,
} from "@/lib/types";

export function useInterviewSession() {
  const [session, setSessionState] = useState<InterviewSession | null>(null);
  const [question, setQuestionState] = useState<GeneratedQuestion | null>(null);
  const [lastAnswer, setLastAnswerState] = useState<{
    answer: string;
    mode: AnswerMode;
  } | null>(null);
  const [feedback, setFeedbackState] = useState<FeedbackResult | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setSessionState(getSession());
    setQuestionState(getCurrentQuestion());
    setLastAnswerState(getLastAnswer());
    setFeedbackState(getLastFeedback());
    setLoaded(true);
  }, []);

  const saveSession = useCallback((s: InterviewSession) => {
    setSession(s);
    setSessionState(s);
  }, []);

  const saveQuestion = useCallback((q: GeneratedQuestion) => {
    setCurrentQuestion(q);
    setQuestionState(q);
  }, []);

  const saveAnswer = useCallback((answer: string, mode: AnswerMode) => {
    const payload = { answer, mode };
    setLastAnswer(payload);
    setLastAnswerState(payload);
  }, []);

  const saveFeedback = useCallback((f: FeedbackResult) => {
    setLastFeedback(f);
    setFeedbackState(f);
  }, []);

  return {
    session,
    question,
    lastAnswer,
    feedback,
    loaded,
    saveSession,
    saveQuestion,
    saveAnswer,
    saveFeedback,
  };
}
