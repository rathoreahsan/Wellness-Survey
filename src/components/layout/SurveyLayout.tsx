import { ReactNode } from "react";

export default function SurveyLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-[100dvh] flex items-start sm:items-center justify-center p-0 sm:p-6 md:p-8 lg:p-12 text-[#1A1A1A] bg-slate-50">
      <main className="w-full max-w-full sm:max-w-lg md:max-w-2xl lg:max-w-3xl h-[100dvh] sm:h-[800px] sm:max-h-[85vh] bg-white sm:rounded-[32px] sm:shadow-2xl overflow-hidden relative flex flex-col items-stretch border-slate-200 sm:border">
        {children}
      </main>
    </div>
  );
}
