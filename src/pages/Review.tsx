import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { useSurveyStore } from "../store/useSurveyStore";
import { surveyQuestions } from "../data/questions";
import {
  Check,
  Edit2,
  ArrowLeft,
  Cloud,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  Home,
  Apple,
  Bus,
  Zap,
  Shield,
  HeartPulse,
  Brain,
  Briefcase,
  Pill,
  Target,
} from "lucide-react";
import { useEffect, useState, ReactNode } from "react";
import { cn } from "../lib/utils";

// Icon mapping helper
const getCategoryIcon = (categoryLabel: string): ReactNode => {
  const label = categoryLabel.toLowerCase();
  const iconClass = "w-5 h-5 text-[#22573D]";
  if (label.includes("housing") || label.includes("home"))
    return <Home className={iconClass} />;
  if (label.includes("food")) return <Apple className={iconClass} />;
  if (label.includes("transportation")) return <Bus className={iconClass} />;
  if (label.includes("utilities")) return <Zap className={iconClass} />;
  if (label.includes("safety")) return <Shield className={iconClass} />;
  if (label.includes("finance") || label.includes("financial"))
    return <Briefcase className={iconClass} />;
  if (label.includes("wellness") || label.includes("health"))
    return <HeartPulse className={iconClass} />;
  if (label.includes("essential")) return <Target className={iconClass} />;
  if (label.includes("substance") || label.includes("medicine"))
    return <Pill className={iconClass} />;
  if (label.includes("social")) return <Brain className={iconClass} />;

  return (
    <div className="w-[18px] h-[18px] bg-[#22573D] opacity-20 rounded-sm" />
  );
};

export default function Review() {
  const navigate = useNavigate();
  const { answers, hasConsented, setStep, completeSurvey } = useSurveyStore();
  const [openCategories, setOpenCategories] = useState<string[]>([]);

  useEffect(() => {
    if (!hasConsented) {
      navigate("/", { replace: true });
    } else {
      // open all categories by default to see review
      const categories = Array.from(
        new Set(surveyQuestions.map((q) => q.categoryLabel)),
      );
      setOpenCategories(categories);
    }
  }, [hasConsented, navigate]);

  if (!hasConsented) return null;

  const handleEdit = (questionId: string) => {
    const index = surveyQuestions.findIndex((q) => q.id === questionId);
    if (index !== -1) {
      setStep(index);
      navigate("/survey");
    }
  };

  const handleSubmit = () => {
    completeSurvey();
    navigate("/completion");
  };

  const toggleCategory = (cat: string) => {
    setOpenCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat],
    );
  };

  const getAnswerDisplay = (questionId: string, answer: any) => {
    if (answer === undefined || answer === "")
      return <span className="text-[#8E8E8E] italic text-[14px]">Skipped</span>;
    if (Array.isArray(answer)) {
      if (answer.length === 0)
        return (
          <span className="text-[#8E8E8E] italic text-[14px]">Skipped</span>
        );

      const q = surveyQuestions.find((q) => q.id === questionId);
      if (!q || !q.options) return answer.join(", ");

      const labels = answer.map(
        (val) => q.options?.find((o) => o.value === val)?.label || val,
      );
      return labels.join(", ");
    }

    const q = surveyQuestions.find((q) => q.id === questionId);
    if (q && q.options) {
      const option = q.options.find((o) => o.value === answer);
      if (option) return option.label;
    }

    return String(answer);
  };

  // Group questions by category
  const categories = Array.from(
    new Set(surveyQuestions.map((q) => q.categoryLabel)),
  );
  const questionsByCategory = categories.map((cat) => ({
    label: cat,
    questions: surveyQuestions.filter((q) => q.categoryLabel === cat),
  }));

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col flex-1 h-full bg-[#FBFBFB] overflow-y-auto"
    >
      <div className="px-5 py-5 flex items-center justify-between sticky top-0 bg-[#FBFBFB] z-10 w-full mb-2">
        <button
          onClick={() => navigate("/survey")}
          className="text-[#4A4A4A] flex items-center gap-2 font-medium"
        >
          <ArrowLeft className="w-5 h-5" /> Review
        </button>
        <div className="flex items-center gap-1.5 text-[#8E8E8E] text-[12px] font-medium">
          <Cloud className="w-4 h-4" strokeWidth={2} />
          Autosaved
        </div>
      </div>

      <div className="px-6 flex-1 flex flex-col pt-2 pb-32">
        <h2 className="text-[28px] font-bold text-[#1A1A1A] tracking-[-0.01em] leading-[1.2] mb-3">
          Review Your Answers
        </h2>
        <p className="text-[#4A4A4A] text-[15px] leading-relaxed mb-8 font-medium">
          Please take a moment to ensure everything looks correct before
          submitting your health survey.
        </p>

        <div className="w-full relative mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-[13px] font-bold text-[#22573D]">
              Completion Status
            </span>
            <span className="text-[13px] font-bold text-[#22573D]">100%</span>
          </div>
          <div className="w-full h-2 bg-[#EAEAEA] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#22573D] rounded-full transition-all duration-500"
              style={{ width: `100%` }}
            />
          </div>
        </div>

        <div className="space-y-4">
          {questionsByCategory.map((catGroup, idx) => {
            const isOpen = openCategories.includes(catGroup.label);
            return (
              <div
                key={idx}
                className="bg-white border border-[#EAEAEA] rounded-[20px] overflow-hidden shadow-sm"
              >
                <button
                  onClick={() => toggleCategory(catGroup.label)}
                  className="w-full p-5 flex items-center justify-between hover:bg-[#F9FAFB] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#F0FDF4] flex items-center justify-center">
                      {getCategoryIcon(catGroup.label)}
                    </div>
                    <span className="font-semibold text-[#1A1A1A] text-[16px]">
                      {catGroup.label}
                    </span>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-[#8E8E8E]" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-[#8E8E8E]" />
                  )}
                </button>

                {isOpen && (
                  <div className="border-t border-[#EAEAEA] px-5 py-2">
                    {catGroup.questions.map((q, qIdx) => {
                      const answer = answers[q.id];
                      return (
                        <div
                          key={q.id}
                          className={cn(
                            "py-4 flex flex-col gap-3",
                            qIdx !== catGroup.questions.length - 1 &&
                              "border-b border-[#F0F0F0]",
                          )}
                        >
                          <div className="flex justify-between items-start gap-4">
                            <h3 className="text-[15px] font-semibold text-[#1A1A1A] leading-snug">
                              {q.question}
                            </h3>
                            <button
                              onClick={() => handleEdit(q.id)}
                              className="w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-[#8E8E8E] hover:bg-[#F0F4F8] hover:text-[#22573D] transition-colors -mt-1 -mr-1"
                            >
                              <Edit2
                                className="w-[16px] h-[16px]"
                                strokeWidth={2.5}
                              />
                            </button>
                          </div>
                          <div className="text-[15px] text-[#4A4A4A] bg-[#F9FAFB] px-4 py-3 rounded-xl inline-block self-start">
                            {getAnswerDisplay(q.id, answer)}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="absolute left-0 right-0 p-5 bg-[#FBFBFB] flex items-center justify-between z-10 w-full border-t border-[#EAEAEA] bottom-0 pb-safe pb-8 sm:pb-5">
        <button
          onClick={() => navigate("/survey")}
          className="flex items-center justify-center gap-1.5 text-[#22573D] font-semibold text-[15px] px-3 py-2 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" strokeWidth={2.5} /> Previous
        </button>
        <button
          onClick={handleSubmit}
          className="px-[26px] py-[14px] rounded-full text-white bg-[#22573D] hover:bg-[#1A432F] transition-all font-semibold flex items-center gap-2 text-[15px] shadow-sm active:scale-95"
        >
          Submit Survey <Check className="w-4 h-4" strokeWidth={2.5} />
        </button>
      </div>
    </motion.div>
  );
}
