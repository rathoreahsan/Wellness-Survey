import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { Leaf, Clock, ArrowRight } from "lucide-react";

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col flex-1 h-full items-stretch overflow-y-auto pb-safe"
    >
      <div className="px-6 pt-6 pb-4 flex items-center justify-start gap-2 shrink-0">
        <Leaf className="w-5 h-5 text-[#22573D]" />
        <span className="text-[#22573D] font-semibold text-lg tracking-tight">
          Wellness Survey
        </span>
      </div>

      <div className="px-6 pt-4 pb-6 flex-1 flex flex-col items-center text-center">
        <div className="w-full bg-[#E8EDE9] rounded-2xl aspect-[3/2] overflow-hidden mb-8 relative">
          {/* Faking the illustration from the design */}
          <img
            src="https://images.unsplash.com/photo-1573497620053-ea5300f94f21?q=80&w=800&auto=format&fit=crop"
            alt="Two people sitting by a plant"
            className="w-full h-full object-cover opacity-90 mix-blend-multiply"
          />
        </div>

        <h1 className="text-[32px] leading-[1.15] font-bold text-[#1A1A1A] tracking-tight mb-4 px-2">
          Hello. We're here to support you.
        </h1>

        <p className="text-[#4A4A4A] text-[15px] leading-relaxed mb-6 font-medium px-1">
          Your health is about more than just medical visits. As a benefit of
          your Wellpoint insurance, we can offer support with food, housing,
          transportation and financial needs.
        </p>

        <p className="text-[#1A1A1A] font-semibold text-[15px] mb-8 px-4">
          Complete this short survey so we can connect you with resources.
        </p>

        <div className="inline-flex items-center gap-2 bg-[#F0F4F8] px-5 py-2.5 rounded-full mb-auto">
          <Clock className="w-[18px] h-[18px] text-[#4A4A4A]" />
          <span className="text-[14px] font-semibold text-[#2D333A]">
            Estimated time: 5-7 minutes
          </span>
        </div>
      </div>

      <div className="p-6 pt-0 mt-auto flex flex-col gap-4">
        <button
          onClick={() => navigate("/consent")}
          className="w-full bg-[#22573D] hover:bg-[#1A432F] text-white py-[18px] rounded-full font-semibold text-[16px] transition-colors active:scale-[0.98]"
        >
          Start My Wellness Survey
        </button>
        <button className="flex items-center justify-center gap-1.5 text-[#22573D] font-semibold text-[14px] py-2 hover:opacity-80">
          Learn More <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
}
