import { Question } from "../types";

export const surveyQuestions: Question[] = [
  {
    id: "q1",
    categoryId: "demographics",
    categoryLabel: "Essential Needs",
    type: "single-choice",
    question:
      "At any point in the past 2 years, has season or migrant farm work been your or your family's main source of income?",
    options: [
      { value: "no", label: "No" },
      { value: "yes", label: "Yes" },
      { value: "prefer-not-to-answer", label: "I prefer not to answer" },
    ],
    allowSkip: false,
  },
  {
    id: "q2",
    categoryId: "housing",
    categoryLabel: "Housing & Home",
    type: "single-choice",
    question: "What is your current living situation?",
    options: [
      { value: "stable", label: "Living in a stable apartment or house" },
      { value: "temporary", label: "Living temporarily with others" },
      {
        value: "shelter",
        label: "Living in a shelter or transitional housing",
      },
      { value: "unhoused", label: "I do not have a steady place to live" },
      { value: "prefer-not-to-answer", label: "I prefer not to answer" },
    ],
  },
  {
    id: "q3",
    categoryId: "housing",
    categoryLabel: "Housing & Home",
    type: "single-choice",
    question: "Are you worried about losing your housing in the next 2 months?",
    options: [
      { value: "no", label: "No, I feel secure in my current home" },
      { value: "yes", label: "Yes, I am worried" },
      { value: "prefer-not-to-answer", label: "I prefer not to answer" },
    ],
  },
  {
    id: "q4",
    categoryId: "food",
    categoryLabel: "Food Security",
    type: "frequency",
    question:
      "Within the past 12 months, how often did you worry that your food would run out before you got money to buy more?",
    options: [
      { value: "never", label: "Never true" },
      { value: "sometimes", label: "Sometimes true" },
      { value: "often", label: "Often true" },
      { value: "prefer-not-to-answer", label: "I prefer not to answer" },
    ],
  },
  {
    id: "q5",
    categoryId: "food",
    categoryLabel: "Food Security",
    type: "frequency",
    question:
      "Within the past 12 months, how often did the food you bought just not last and you didn't have money to get more?",
    options: [
      { value: "never", label: "Never true" },
      { value: "sometimes", label: "Sometimes true" },
      { value: "often", label: "Often true" },
      { value: "prefer-not-to-answer", label: "I prefer not to answer" },
    ],
  },
  {
    id: "q6",
    categoryId: "transportation",
    categoryLabel: "Transportation",
    type: "single-choice",
    question:
      "In the past 12 months, has a lack of transportation kept you from getting to medical appointments or getting medications?",
    options: [
      { value: "no", label: "No" },
      { value: "yes", label: "Yes" },
      { value: "prefer-not-to-answer", label: "I prefer not to answer" },
    ],
  },
  {
    id: "q7",
    categoryId: "utilities",
    categoryLabel: "Essential Needs",
    type: "single-choice",
    question:
      "In the past 12 months, has the electric, gas, oil, or water company threatened to shut off your services?",
    options: [
      { value: "no", label: "No" },
      { value: "yes", label: "Yes" },
      { value: "prefer-not-to-answer", label: "I prefer not to answer" },
    ],
  },
  {
    id: "q8",
    categoryId: "safety",
    categoryLabel: "Safety",
    type: "single-choice",
    question:
      "How often do you feel unsafe in your current living situation or neighborhood?",
    options: [
      { value: "never", label: "Never" },
      { value: "sometimes", label: "Sometimes" },
      { value: "often", label: "Often" },
      { value: "prefer-not-to-answer", label: "I prefer not to answer" },
    ],
  },
  {
    id: "q9",
    categoryId: "needs",
    categoryLabel: "Essential Needs",
    type: "multi-select",
    question:
      "In the past year, have you or any family members been unable to get any of the following when it was really needed?",
    description:
      "Select all that apply. This helps us understand the resources you might need support with.",
    options: [
      { value: "food", label: "Food" },
      { value: "utilities", label: "Utilities" },
      { value: "medicine", label: "Medicine / Health Care" },
      { value: "phone", label: "Phone" },
      { value: "clothing", label: "Clothing" },
      { value: "childcare", label: "Child Care" },
      { value: "other", label: "Other" },
      { value: "none", label: "None of the above" },
    ],
  },
  {
    id: "q10",
    categoryId: "social",
    categoryLabel: "Social Connections",
    type: "frequency",
    question: "How often do you feel lonely or isolated from those around you?",
    options: [
      { value: "never", label: "Never" },
      { value: "rarely", label: "Rarely" },
      { value: "sometimes", label: "Sometimes" },
      { value: "often", label: "Often" },
      { value: "prefer-not-to-answer", label: "I prefer not to answer" },
    ],
  },
  {
    id: "q11",
    categoryId: "stress",
    categoryLabel: "Wellness",
    type: "single-choice",
    question:
      "In the last month, how often have you felt that you were unable to control the important things in your life?",
    options: [
      { value: "never", label: "Never" },
      { value: "almost-never", label: "Almost never" },
      { value: "sometimes", label: "Sometimes" },
      { value: "fairly-often", label: "Fairly often" },
      { value: "very-often", label: "Very often" },
      { value: "prefer-not-to-answer", label: "I prefer not to answer" },
    ],
  },
  {
    id: "q12",
    categoryId: "finance",
    categoryLabel: "Financial Health",
    type: "single-choice",
    question:
      "How hard is it for you to pay for the very basics like food, housing, medical care, and heating?",
    options: [
      { value: "not-hard", label: "Not hard at all" },
      { value: "somewhat-hard", label: "Somewhat hard" },
      { value: "very-hard", label: "Very hard" },
      { value: "prefer-not-to-answer", label: "I prefer not to answer" },
    ],
  },
  {
    id: "q13",
    categoryId: "care",
    categoryLabel: "Care Giving",
    type: "single-choice",
    question:
      "Do you provide unpaid care to an adult relative, partner, or friend?",
    options: [
      { value: "no", label: "No" },
      { value: "yes", label: "Yes" },
      { value: "prefer-not-to-answer", label: "I prefer not to answer" },
    ],
  },
  {
    id: "q14",
    categoryId: "education",
    categoryLabel: "Education & Employment",
    type: "single-choice",
    question: "Are you currently employed?",
    options: [
      { value: "full-time", label: "Yes, full-time" },
      { value: "part-time", label: "Yes, part-time" },
      { value: "unemployed-looking", label: "No, but looking for work" },
      {
        value: "unemployed-not-looking",
        label: "No, and not looking for work",
      },
      { value: "retired", label: "Retired" },
      { value: "student", label: "Student" },
      { value: "prefer-not-to-answer", label: "I prefer not to answer" },
    ],
  },
  {
    id: "q15",
    categoryId: "substance",
    categoryLabel: "Wellness",
    type: "frequency",
    question: "How often do you have a drink containing alcohol?",
    options: [
      { value: "never", label: "Never" },
      { value: "monthly-or-less", label: "Monthly or less" },
      { value: "2-4-times-month", label: "2-4 times a month" },
      { value: "2-3-times-week", label: "2-3 times a week" },
      { value: "4-or-more-week", label: "4 or more times a week" },
      { value: "prefer-not-to-answer", label: "I prefer not to answer" },
    ],
  },
  {
    id: "q16",
    categoryId: "substance",
    categoryLabel: "Wellness",
    type: "single-choice",
    question:
      "In the past year, have you used any recreational drugs or prescription medications for non-medical reasons?",
    options: [
      { value: "no", label: "No" },
      { value: "yes", label: "Yes" },
      { value: "prefer-not-to-answer", label: "I prefer not to answer" },
    ],
  },
  {
    id: "q17",
    categoryId: "safety",
    categoryLabel: "Safety & Relationships",
    type: "single-choice",
    question:
      "In the past year, have you been afraid of your partner or ex-partner?",
    options: [
      { value: "no", label: "No" },
      { value: "yes", label: "Yes" },
      { value: "unsure", label: "Unsure" },
      {
        value: "no-partner",
        label: "I have not had a partner in the past year",
      },
      { value: "prefer-not-to-answer", label: "I prefer not to answer" },
    ],
  },
];
