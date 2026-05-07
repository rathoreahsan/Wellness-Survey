import { motion } from "motion/react";
import { Check, ArrowLeft, Download, UserPlus, Grid } from "lucide-react";
import { useSurveyStore } from "../store/useSurveyStore";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { surveyQuestions } from "../data/questions";

export default function Completion() {
  const { isCompleted, resetSurvey, answers } = useSurveyStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isCompleted) {
      navigate("/", { replace: true });
    }
  }, [isCompleted, navigate]);

  if (!isCompleted) return null;

  const downloadPDF = () => {
    const doc = new jsPDF();

    // Add title
    doc.setFontSize(20);
    doc.setTextColor(34, 87, 61); // #22573D
    doc.text("Wellness Survey Results", 14, 22);

    doc.setFontSize(10);
    doc.setTextColor(100, 100, 100);
    doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 30);

    const tableData = surveyQuestions.map((q) => {
      let answerText = "Skipped";
      const ans = answers[q.id];

      if (ans) {
        if (Array.isArray(ans)) {
          if (ans.length > 0) {
            answerText = ans
              .map(
                (val) => q.options?.find((o) => o.value === val)?.label || val,
              )
              .join(", ");
          }
        } else {
          const option = q.options?.find((o) => o.value === ans);
          answerText = option ? option.label : String(ans);
        }
      }

      return [q.categoryLabel, q.question, answerText];
    });

    autoTable(doc, {
      startY: 40,
      head: [["Category", "Question", "Your Answer"]],
      body: tableData,
      theme: "grid",
      headStyles: { fillColor: [34, 87, 61], textColor: 255 },
      columnStyles: {
        0: { cellWidth: 35 },
        1: { cellWidth: 85 },
        2: { cellWidth: 60 },
      },
      styles: { fontSize: 10, cellPadding: 4, overflow: "linebreak" },
    });

    doc.save("wellness_survey_results.pdf");
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col flex-1 h-full bg-[#FBFBFB] overflow-y-auto"
    >
      <div className="px-5 py-5 flex items-center sticky top-0 bg-[#FBFBFB] z-10 w-full mb-4">
        <button className="text-[#4A4A4A] flex items-center gap-2 font-medium">
          <ArrowLeft className="w-5 h-5" /> Thank You
        </button>
      </div>

      <div className="px-6 pb-32 flex-1 flex flex-col text-center">
        <div className="w-[84px] h-[84px] rounded-full bg-[#D1FAE5] flex items-center justify-center mx-auto mb-6">
          <div className="w-[60px] h-[60px] rounded-full bg-[#22573D] flex items-center justify-center shadow-lg">
            <Check className="w-8 h-8 text-white" strokeWidth={3} />
          </div>
        </div>

        <h2 className="text-[28px] font-bold text-[#1A1A1A] tracking-[-0.01em] leading-[1.2] mb-3 px-2">
          Thank you for sharing. We appreciate your time.
        </h2>

        <p className="text-[#4A4A4A] text-[15px] leading-relaxed mb-8 font-medium px-1">
          Your responses have been securely submitted. This information helps us
          provide you with the most relevant care and support.
        </p>

        <div className="space-y-4 mb-8 w-full border-t border-[#EAEAEA] pt-8">
          <div className="bg-white border text-left border-[#EAEAEA] rounded-[24px] p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-[#F0F4F8] flex items-center justify-center">
                <UserPlus className="w-5 h-5 text-[#305CC0]" />
              </div>
              <h3 className="font-bold text-[#1A1A1A] text-[17px]">
                Provider Review
              </h3>
            </div>
            <p className="text-[#4A4A4A] text-[14px] leading-relaxed">
              Our clinical team will review your survey results within 48 hours.
              If any immediate needs are identified, your primary care
              coordinator will reach out via the patient portal to discuss
              tailored support options.
            </p>
          </div>

          <div className="bg-white border text-left border-[#EAEAEA] rounded-[24px] p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-[#FCF0E5] flex items-center justify-center">
                <Grid className="w-5 h-5 text-[#C87529]" />
              </div>
              <h3 className="font-bold text-[#1A1A1A] text-[17px]">
                Your Summary
              </h3>
            </div>
            <div className="bg-[#F9FAFB] rounded-xl p-4 flex items-center justify-between border border-[#EAEAEA]">
              <div className="flex space-x-3 items-center">
                <span className="w-8 h-10 bg-white rounded shadow flex flex-col justify-between py-1.5 px-1 bg-gradient-to-br from-white to-slate-50">
                  <span className="w-full h-[3px] bg-[#22573D] rounded-full" />
                  <span className="w-[80%] h-[2px] bg-slate-200" />
                  <span className="w-[60%] h-[2px] bg-slate-200" />
                </span>
                <div>
                  <p className="text-[#1A1A1A] text-[14px] font-semibold">
                    Survey Results
                  </p>
                  <p className="text-[#8E8E8E] text-[12px] font-medium mt-0.5">
                    PDF Document
                  </p>
                </div>
              </div>
              <button
                onClick={downloadPDF}
                className="w-10 h-10 rounded-full bg-white flex items-center justify-center border border-[#EAEAEA] shadow-sm text-[#4A4A4A] hover:bg-slate-50 transition-colors"
                title="Download PDF"
              >
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute left-0 right-0 p-5 bg-[#FBFBFB] z-10 w-full border-t border-[#EAEAEA] bottom-0 pb-safe pb-8 sm:pb-5">
        <button
          onClick={() => {
            resetSurvey();
            navigate("/");
          }}
          className="w-full py-[18px] rounded-full font-semibold text-[16px] transition-all flex items-center justify-center gap-2 bg-white border border-[#EAEAEA] shadow-sm text-[#1A1A1A] hover:bg-[#F9FAFB] active:scale-[0.98]"
        >
          <Grid className="w-5 h-5 text-[#8E8E8E]" /> Close The Window
        </button>
      </div>
    </motion.div>
  );
}
