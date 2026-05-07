import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { useSurveyStore } from "../store/useSurveyStore";
import { surveyQuestions } from "../data/questions";
import ProgressBar from "../components/survey/ProgressBar";
import QuestionRenderer from "../components/survey/QuestionRenderer";
import { ArrowLeft, Cloud } from "lucide-react";

export default function Survey() {
  const navigate = useNavigate();
  const { hasConsented, currentStep, nextStep, prevStep } = useSurveyStore();

  useEffect(() => {
    if (!hasConsented) {
      navigate("/consent", { replace: true });
    }
  }, [hasConsented, navigate]);

  if (!hasConsented) return null;

  const currentQuestion = surveyQuestions[currentStep];
  const isLastQuestion = currentStep === surveyQuestions.length - 1;
  const totalSteps = surveyQuestions.length;

  const handleNext = () => {
    if (isLastQuestion) {
      navigate("/review");
    } else {
      nextStep();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handlePrev = () => {
    if (currentStep === 0) {
      navigate("/consent");
    } else {
      prevStep();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="flex flex-col flex-1 h-full bg-[#FBFBFB]">
      <div className="px-5 py-5 flex items-center justify-between sticky top-0 bg-[#FBFBFB] z-10 w-full mb-2">
        <button
          onClick={handlePrev}
          className="text-[#4A4A4A] flex items-center gap-2 font-medium"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="text-[16px] font-semibold text-[#1A1A1A]">
          {currentStep + 1} of {totalSteps}
        </div>
        <div className="flex items-center gap-1.5 text-[#8E8E8E] text-[12px] font-medium">
          <Cloud className="w-4 h-4" strokeWidth={2} />
          Autosaved
        </div>
      </div>

      <div className="px-6 flex-1 flex flex-col pt-2 relative">
        <ProgressBar />

        <div className="flex-1 w-full mt-2 relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="absolute inset-0 w-full h-full flex flex-col"
            >
              <QuestionRenderer
                question={currentQuestion}
                onNext={handleNext}
                onPrev={handlePrev}
                isLast={isLastQuestion}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
