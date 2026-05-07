import { create } from "zustand";
import { persist } from "zustand/middleware";
import { AnswerValue } from "../types";

interface SurveyState {
  hasConsented: boolean;
  currentStep: number;
  answers: Record<string, AnswerValue>;
  isCompleted: boolean;
  setConsent: (consented: boolean) => void;
  setAnswer: (questionId: string, answer: AnswerValue) => void;
  nextStep: () => void;
  prevStep: () => void;
  setStep: (step: number) => void;
  completeSurvey: () => void;
  resetSurvey: () => void;
}

export const useSurveyStore = create<SurveyState>()(
  persist(
    (set) => ({
      hasConsented: false,
      currentStep: 0,
      answers: {},
      isCompleted: false,
      setConsent: (consented) => set({ hasConsented: consented }),
      setAnswer: (questionId, answer) =>
        set((state) => ({
          answers: { ...state.answers, [questionId]: answer },
        })),
      nextStep: () => set((state) => ({ currentStep: state.currentStep + 1 })),
      prevStep: () =>
        set((state) => ({ currentStep: Math.max(0, state.currentStep - 1) })),
      setStep: (step) => set({ currentStep: step }),
      completeSurvey: () => set({ isCompleted: true }),
      resetSurvey: () =>
        set({
          hasConsented: false,
          currentStep: 0,
          answers: {},
          isCompleted: false,
        }),
    }),
    {
      name: "sdoh-survey-storage",
    },
  ),
);
