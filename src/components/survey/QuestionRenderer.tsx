import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Question } from "../../types";
import { useSurveyStore } from "../../store/useSurveyStore";
import { cn } from "../../lib/utils";
import { ChevronRight, ChevronLeft } from "lucide-react";
import { useEffect } from "react";

interface QuestionRendererProps {
  question: Question;
  onNext: () => void;
  onPrev: () => void;
  isLast: boolean;
}

export default function QuestionRenderer({
  question,
  onNext,
  onPrev,
  isLast,
}: QuestionRendererProps) {
  const { answers, setAnswer } = useSurveyStore();

  // Build dynamic schema
  let schema: z.ZodTypeAny = z.any();
  if (!question.allowSkip) {
    if (question.type === "multi-select") {
      schema = z.array(z.string()).min(1, "Please select at least one option.");
    } else {
      schema = z.string().min(1, "Please provide an answer.");
    }
  }

  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
    reset,
    watch,
  } = useForm({
    resolver: zodResolver(z.object({ answer: schema })),
    defaultValues: {
      answer:
        answers[question.id] !== undefined
          ? answers[question.id]
          : question.type === "multi-select"
            ? []
            : "",
    },
    mode: "onChange",
  });

  // Reset form when question changes to load new default values
  useEffect(() => {
    reset({
      answer:
        answers[question.id] !== undefined
          ? answers[question.id]
          : question.type === "multi-select"
            ? []
            : "",
    });
  }, [question.id, answers, reset]);

  const onSubmit = (data: any) => {
    // Save to store
    if (
      data.answer === undefined ||
      data.answer === "" ||
      (Array.isArray(data.answer) && data.answer.length === 0)
    ) {
      if (answers[question.id] !== undefined) {
        // Optionally remove the answer if it was cleared
        // In this implementation we will just overwrite it with an empty value
        // so it shows as skipped.
        setAnswer(question.id, "");
      }
    } else {
      setAnswer(question.id, data.answer);
    }
    onNext();
  };

  const handleSkip = () => {
    setAnswer(question.id, "");
    onNext();
  };

  const answerValue = watch("answer");
  const isAnswered =
    question.type === "multi-select"
      ? Array.isArray(answerValue) && answerValue.length > 0
      : answerValue !== undefined && answerValue !== "";

  const renderInput = () => {
    switch (question.type) {
      case "single-choice":
      case "yes-no":
      case "frequency":
        return (
          <Controller
            name="answer"
            control={control}
            render={({ field }) => (
              <div className="space-y-3 pb-8">
                {question.options?.map((opt) => {
                  const isSelected = field.value === opt.value;
                  return (
                    <div
                      key={opt.value}
                      onClick={() => field.onChange(opt.value)}
                      className="flex items-center py-[18px] px-6 rounded-2xl cursor-pointer transition-all duration-200 bg-[#F9FAFB] hover:bg-[#F3F4F6] mt-3"
                    >
                      <div
                        className={cn(
                          "w-6 h-6 rounded-full border-[1.5px] flex items-center justify-center shrink-0 mr-4 transition-colors",
                          isSelected ? "border-[#22573D]" : "border-[#B0B0B0]",
                        )}
                      >
                        {isSelected && (
                          <div className="w-3.5 h-3.5 rounded-full bg-[#22573D]" />
                        )}
                      </div>
                      <span className="text-[17px] text-[#1A1A1A] font-medium leading-snug">
                        {opt.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          />
        );

      case "multi-select":
        return (
          <Controller
            name="answer"
            control={control}
            render={({ field }) => (
              <div className="space-y-3 pb-8">
                {question.options?.map((opt) => {
                  const currentValues = Array.isArray(field.value)
                    ? field.value
                    : [];
                  const isSelected = currentValues.includes(opt.value);

                  return (
                    <div
                      key={opt.value}
                      onClick={() => {
                        if (isSelected) {
                          field.onChange(
                            currentValues.filter(
                              (v: string) => v !== opt.value,
                            ),
                          );
                        } else {
                          field.onChange([...currentValues, opt.value]);
                        }
                      }}
                      className="flex items-center py-[18px] px-6 rounded-2xl cursor-pointer transition-all duration-200 bg-[#F9FAFB] hover:bg-[#F3F4F6] mt-3"
                    >
                      <div
                        className={cn(
                          "w-6 h-6 rounded border-[1.5px] flex items-center justify-center shrink-0 mr-4 transition-colors",
                          isSelected
                            ? "border-[#22573D] bg-[#22573D]"
                            : "border-[#B0B0B0] bg-white",
                        )}
                      >
                        {isSelected && (
                          <svg
                            className="w-4 h-4 text-white"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg>
                        )}
                      </div>
                      <span className="text-[17px] text-[#1A1A1A] font-medium leading-snug">
                        {opt.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          />
        );

      case "text":
        return (
          <Controller
            name="answer"
            control={control}
            render={({ field }) => (
              <textarea
                {...field}
                className="w-full p-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-600 focus:border-emerald-600 transition-colors text-lg text-slate-800 min-h-[120px] resize-y"
                placeholder="Type your response here..."
              />
            )}
          />
        );

      case "rating":
        // 1 to 5 rating scale
        return (
          <Controller
            name="answer"
            control={control}
            render={({ field }) => (
              <div className="flex flex-col space-y-4">
                <div className="flex justify-between items-center sm:hidden pb-2 text-sm text-slate-500 font-medium">
                  <span>Not at all</span>
                  <span>Extremely</span>
                </div>
                <div className="flex gap-2 sm:gap-4 justify-between w-full">
                  {[1, 2, 3, 4, 5].map((val) => {
                    const isSelected = String(field.value) === String(val);
                    return (
                      <button
                        key={val}
                        type="button"
                        onClick={() => field.onChange(String(val))}
                        className={cn(
                          "w-12 h-12 sm:w-16 sm:h-16 rounded-full flex flex-col items-center justify-center border font-medium text-lg transition-all duration-200 shrink-0",
                          isSelected
                            ? "border-emerald-600 bg-emerald-600 text-white shadow-md transform scale-105"
                            : "border-slate-200 text-slate-600 bg-white hover:border-emerald-300 hover:bg-slate-50",
                        )}
                      >
                        {val}
                      </button>
                    );
                  })}
                </div>
                <div className="hidden sm:flex justify-between text-sm text-slate-500 font-medium px-2">
                  <span>Not at all</span>
                  <span>Extremely</span>
                </div>
              </div>
            )}
          />
        );

      default:
        return <div>Unsupported question type</div>;
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col h-full bg-[#FBFBFB] relative pb-32"
    >
      <div className="flex-1 overflow-y-auto w-full no-scrollbar px-1">
        <h2 className="text-[28px] sm:text-[32px] font-bold text-[#1A1A1A] tracking-[-0.01em] leading-[1.2] mb-4">
          {question.question}
        </h2>
        {question.type === "multi-select" && (
          <p className="text-[#4A4A4A] text-[15px] leading-relaxed mb-6 font-medium">
            Select all that apply. This helps us understand the resources you
            might need support with.
          </p>
        )}
        {question.description && question.type !== "multi-select" && (
          <p className="text-[#4A4A4A] text-[15px] leading-relaxed mb-6 font-medium">
            {question.description}
          </p>
        )}
        {renderInput()}
        {errors.answer && (
          <p className="text-rose-500 text-sm font-medium mt-2">
            {errors.answer.message as string}
          </p>
        )}
      </div>

      <div className="absolute left-0 right-0 p-5 bg-[#FBFBFB] flex items-center justify-between z-10 w-full border-t border-[#EAEAEA] bottom-0 pb-safe pb-8 sm:pb-5">
        <button
          type="button"
          onClick={onPrev}
          className="flex items-center justify-center gap-1.5 text-[#22573D] font-semibold text-[15px] px-3 py-2 transition-colors"
        >
          <ChevronLeft className="w-4 h-4" strokeWidth={2.5} /> Previous
        </button>

        <button
          type="submit"
          disabled={!(isValid || isAnswered || question.allowSkip)}
          className={cn(
            "px-[26px] py-[14px] rounded-full text-white font-semibold flex items-center gap-1.5 transition-colors shadow-sm text-[15px]",
            isValid || isAnswered || question.allowSkip
              ? "bg-[#22573D] hover:bg-[#1A432F] active:scale-95"
              : "bg-[#8CA899] cursor-not-allowed",
          )}
        >
          {isLast ? "Review" : "Next"}{" "}
          <ChevronRight className="w-4 h-4" strokeWidth={2.5} />
        </button>
      </div>
    </form>
  );
}
