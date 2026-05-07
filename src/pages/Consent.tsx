import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useSurveyStore } from "../store/useSurveyStore";
import {
  ArrowLeft,
  ShieldCheck,
  HeartHandshake,
  MessageSquare,
  ChevronRight,
} from "lucide-react";
import { cn } from "../lib/utils";

const consentSchema = z.object({
  understand: z.boolean().refine((val) => val === true, {
    message: "You must confirm to continue.",
  }),
  consent: z.boolean().refine((val) => val === true, {
    message: "You must consent to continue.",
  }),
});

type ConsentFormValues = z.infer<typeof consentSchema>;

export default function Consent() {
  const navigate = useNavigate();
  const { setConsent } = useSurveyStore();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ConsentFormValues>({
    resolver: zodResolver(consentSchema),
    defaultValues: {
      understand: false,
      consent: false,
    },
  });

  const understandChecked = watch("understand");
  const consentChecked = watch("consent");
  const isValid = understandChecked && consentChecked;

  const onSubmit = (data: ConsentFormValues) => {
    if (data.understand && data.consent) {
      setConsent(true);
      navigate("/survey");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col flex-1 h-full items-stretch bg-[#FBFBFB] overflow-y-auto"
    >
      <div className="px-5 py-5 flex items-center justify-between sticky top-0 bg-[#FBFBFB] z-10">
        <button
          onClick={() => navigate("/")}
          className="text-[#4A4A4A] flex items-center gap-2 font-medium"
        >
          <ArrowLeft className="w-5 h-5" /> Getting Started
        </button>
      </div>

      <div className="px-6 pb-6 pt-2 flex-1 flex flex-col">
        <h1 className="text-[28px] font-bold text-[#1A1A1A] tracking-tight mb-3 text-center px-4">
          Your Privacy Matters
        </h1>
        <p className="text-[#4A4A4A] text-center text-[15px] leading-relaxed mb-8 px-2 font-medium">
          Before we begin, we want to explain how we use your information to
          help you get the care you need.
        </p>

        <div className="space-y-4 mb-10 w-full">
          <div className="bg-white border text-center border-[#EAEAEA] rounded-[24px] p-6 shadow-sm">
            <div className="w-[42px] h-[42px] rounded-full bg-[#E5F5ED] flex items-center justify-center mx-auto mb-4">
              <ShieldCheck className="w-5 h-5 text-[#22573D]" strokeWidth={2} />
            </div>
            <h3 className="font-semibold text-[#1A1A1A] text-[17px] mb-2">
              Safe & Secure
            </h3>
            <p className="text-[#4A4A4A] text-[14px] leading-relaxed">
              Your data is encrypted and protected by the highest healthcare
              security standards.
            </p>
          </div>

          <div className="bg-white border text-center border-[#EAEAEA] rounded-[24px] p-6 shadow-sm">
            <div className="w-[42px] h-[42px] rounded-full bg-[#E5E9F5] flex items-center justify-center mx-auto mb-4">
              {/* Using an icon roughly resembling the one in the design */}
              <HeartHandshake
                className="w-5 h-5 text-[#305CC0]"
                strokeWidth={2}
              />
            </div>
            <h3 className="font-semibold text-[#1A1A1A] text-[17px] mb-2">
              Voluntary
            </h3>
            <p className="text-[#4A4A4A] text-[14px] leading-relaxed">
              This survey is optional. Your healthcare benefits will never be
              affected by your choices.
            </p>
          </div>

          <div className="bg-white border text-center border-[#EAEAEA] rounded-[24px] p-6 shadow-sm">
            <div className="w-[42px] h-[42px] rounded-full bg-[#FCF0E5] flex items-center justify-center mx-auto mb-4">
              <MessageSquare
                className="w-5 h-5 text-[#C87529]"
                strokeWidth={2}
              />
            </div>
            <h3 className="font-semibold text-[#1A1A1A] text-[17px] mb-2">
              How We Use Your Response?
            </h3>
            <p className="text-[#4A4A4A] text-[14px] leading-relaxed">
              We use your responses to offer support with food, housing,
              transportation services and financial needs.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 mt-auto">
          <div>
            <h3 className="font-semibold text-[#1A1A1A] text-[16px] mb-4">
              Required Confirmations
            </h3>
            <div className="space-y-4">
              <label className="flex items-start gap-4 cursor-pointer">
                <div className="mt-0.5">
                  <div
                    className={cn(
                      "w-6 h-6 rounded flex border items-center justify-center transition-colors",
                      understandChecked
                        ? "bg-[#22573D] border-[#22573D]"
                        : "border-[#B0B0B0] bg-white",
                    )}
                  >
                    <input
                      type="checkbox"
                      {...register("understand")}
                      className="hidden"
                    />
                    {understandChecked && (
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
                </div>
                <div>
                  <span className="block text-[#1A1A1A] text-[15px] font-medium leading-snug mb-1">
                    I understand how my information will be used.
                  </span>
                  <span className="block text-[#4A4A4A] text-[13px] leading-relaxed">
                    Confirming you have read our explanation of data usage for
                    care coordination.
                  </span>
                </div>
              </label>

              <label className="flex items-start gap-4 cursor-pointer">
                <div className="mt-0.5">
                  <div
                    className={cn(
                      "w-6 h-6 rounded flex border items-center justify-center transition-colors",
                      consentChecked
                        ? "bg-[#22573D] border-[#22573D]"
                        : "border-[#B0B0B0] bg-white",
                    )}
                  >
                    <input
                      type="checkbox"
                      {...register("consent")}
                      className="hidden"
                    />
                    {consentChecked && (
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
                </div>
                <div>
                  <span className="block text-[#1A1A1A] text-[15px] font-medium leading-snug mb-1">
                    I consent to share my data for care coordination.
                  </span>
                  <span className="block text-[#4A4A4A] text-[13px] leading-relaxed">
                    This allows us to share specific needs with vetted service
                    providers.
                  </span>
                </div>
              </label>
            </div>
          </div>

          <button
            type="submit"
            className={cn(
              "w-full py-[18px] rounded-full font-semibold text-[16px] transition-all flex items-center justify-center gap-1.5",
              isValid
                ? "bg-[#22573D] hover:bg-[#1A432F] text-white active:scale-[0.98]"
                : "bg-[#8CA899] text-white/90 cursor-not-allowed",
            )}
            disabled={!isValid}
          >
            I Understand, Let's Begin{" "}
            <ChevronRight className="w-5 h-5 opacity-80" />
          </button>
        </form>
      </div>
    </motion.div>
  );
}
