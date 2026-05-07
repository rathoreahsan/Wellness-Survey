import { useSurveyStore } from "../../store/useSurveyStore";
import { surveyQuestions } from "../../data/questions";

export default function ProgressBar() {
  const { currentStep } = useSurveyStore();
  const totalSteps = surveyQuestions.length;
  const progress = Math.max(
    0,
    Math.min(100, ((currentStep + 1) / totalSteps) * 100),
  );
  const currentCategory =
    surveyQuestions[currentStep]?.categoryLabel || "Essential Needs";

  return (
    <div className="w-full mb-6 relative px-1">
      <div className="w-full h-2 bg-[#EAEAEA] rounded-full mb-2 overflow-hidden">
        <div
          className="h-full bg-[#22573D] rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="flex justify-between items-center">
        <span className="text-[13px] font-semibold text-[#1A1A1A]">
          {Math.round(progress)}% Complete
        </span>
        <span className="text-[13px] font-bold text-[#22573D]">
          {currentCategory}
        </span>
      </div>
    </div>
  );
}
