import React, { useState } from 'react';
import { ShieldCheck, FileText, Lightbulb, ChevronRight, X, Sparkles } from 'lucide-react';

interface OnboardingModalProps {
  onClose: () => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({ onClose }) => {
  const [step, setStep] = useState(0);

  const steps = [
    {
      title: "医学科研转化智能顾问",
      description: "您的私人科研策略专家。我不仅回答问题，更为您预判合规风险，优化转化路径。",
      icon: <Sparkles className="w-12 h-12 text-medical-500" />,
      color: "bg-medical-50"
    },
    {
      title: "全流程合规护航",
      description: "从伦理备案、HGR（人遗）申报到数据出境安全评估，为您构建坚实的科研合规防线。",
      icon: <ShieldCheck className="w-12 h-12 text-emerald-500" />,
      color: "bg-emerald-50"
    },
    {
      title: "转化与知识产权策略",
      description: "解析成果归属，审核转化合同条款，确保医生与医院权益最大化。",
      icon: <FileText className="w-12 h-12 text-indigo-500" />,
      color: "bg-indigo-50"
    }
  ];

  const handleNext = () => {
    if (step < steps.length - 1) {
      setStep(step + 1);
    } else {
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-sm animate-[fadeIn_0.3s_ease-out]">
      <div className="bg-white/90 w-full max-w-md mx-4 rounded-3xl shadow-2xl overflow-hidden border border-white/50 animate-scale-in relative">
        
        {/* Decorative background elements */}
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-br from-medical-500/10 to-transparent pointer-events-none" />
        <div className="absolute -top-10 -right-10 w-32 h-32 bg-medical-400/20 rounded-full blur-2xl pointer-events-none" />

        <div className="p-8 relative">
          {/* Header Progress */}
          <div className="flex justify-between items-center mb-8">
            <div className="flex space-x-2">
              {steps.map((_, i) => (
                <div 
                  key={i} 
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    i === step ? 'w-8 bg-medical-500' : 'w-2 bg-slate-200'
                  }`} 
                />
              ))}
            </div>
            <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
              <X size={20} />
            </button>
          </div>

          {/* Content */}
          <div className="flex flex-col items-center text-center min-h-[220px]">
             <div className={`p-6 rounded-2xl mb-6 ${steps[step].color} shadow-inner transition-colors duration-500`}>
                {steps[step].icon}
             </div>
             
             <h2 className="text-2xl font-bold text-slate-800 mb-3 animate-fade-in-up">
               {steps[step].title}
             </h2>
             
             <p className="text-slate-500 leading-relaxed text-sm animate-fade-in-up [animation-delay:100ms]">
               {steps[step].description}
             </p>
          </div>

          {/* Action */}
          <button 
            onClick={handleNext}
            className="w-full mt-8 bg-gradient-to-r from-medical-600 to-medical-500 text-white font-semibold py-3.5 px-6 rounded-xl shadow-lg hover:shadow-medical-500/30 active:scale-[0.98] transition-all flex items-center justify-center group"
          >
            {step === steps.length - 1 ? '开启咨询' : '下一步'}
            {step !== steps.length - 1 && <ChevronRight size={18} className="ml-1 group-hover:translate-x-1 transition-transform" />}
          </button>
        </div>
      </div>
    </div>
  );
};
