"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, FileText, CheckCircle, AlertTriangle, ChevronRight, Check, Loader2 } from "lucide-react";

// Types
type Platform = "Instagram" | "LinkedIn" | "Discord";

type Draft = {
  id: string;
  title: string;
  platform: Platform;
  content: string;
  score: number | null;
  feedback: {
    hook: string;
    readability: string;
    cta: string;
  } | null;
};

// Mock Data — AskLumenAI DPR Aggressive Hooks
const DRAFTS: Draft[] = [
  {
    id: "d1",
    title: "IG Reel: Stop Switching Between 11 Apps",
    platform: "Instagram",
    content: "Stop switching between 11 apps to write one literature review. ChatGPT hallucinates citations. Zotero doesn't read PDFs. Notion can't search research papers. LumenAI does ALL of it — in one tab. Real citations. Real PDFs. Real time saved. Your thesis deadline is in 3 weeks. Link in bio.",
    score: null,
    feedback: {
      hook: "Excellent. '11 apps' is a hyper-specific pain point — immediately relatable to every grad student. First 3 seconds will stop the scroll.",
      readability: "Perfect for Reels. Short punchy sentences. Each line earns the next swipe.",
      cta: "Strong urgency with deadline anchor. Consider adding 'Free for 7 days' to reduce friction to zero."
    }
  },
  {
    id: "d2",
    title: "LinkedIn: ChatGPT Makes Up Your References",
    platform: "LinkedIn",
    content: "I've reviewed 400+ student theses this semester. The #1 reason for grade deductions? Fake citations from ChatGPT. \n\nChatGPT doesn't read papers. It predicts words. It will confidently cite a paper that does not exist.\n\nAskLumenAI only cites sources it has actually read. Every reference links to the real PDF. Every claim is traceable.\n\nIf you're a grad student, researcher, or academic — this is the tool your university doesn't want you to know about yet.\n\n→ 3,200 students switched in the last 30 days. Here's why:",
    score: null,
    feedback: {
      hook: "World-class. Opens with authority ('400+ theses reviewed') and immediately triggers fear of failure. This WILL go viral in academic LinkedIn circles.",
      readability: "Optimal. Paragraph breaks every 2 lines for LinkedIn's mobile-first readers. The 'it predicts words' line is quotable.",
      cta: "The '3,200 students' social proof + cliffhanger is elite-level copywriting. Add a direct link in first comment for algorithm boost."
    }
  },
  {
    id: "d3",
    title: "Discord Blast: Ambassador Program — ₹15K/Month",
    platform: "Discord",
    content: "@everyone — we're opening 5 spots for campus ambassadors this week.\n\nNot the usual 'post this promo code' deal.\n\nYou get: ₹500 per verified signup. Real commission. Paid monthly.\n\nTop ambassador last month: ₹15,400 in 30 days from their university alone.\n\nRequirements: You're a student. You believe in the product. You have a phone.\n\nApplication closes Friday. 2 minutes to apply — link below.",
    score: null,
    feedback: {
      hook: "Strong open. @everyone + 'opening 5 spots' creates scarcity immediately.",
      readability: "Clean. 'Not the usual promo code deal' directly kills the #1 objection before it forms — sophisticated copy.",
      cta: "The ₹15,400 proof-point is the single most powerful line. Lead with this number next time. '2 minutes to apply' removes all friction."
    }
  }
];

// Mock specific scores
const GET_MOCK_SCORE = (id: string) => {
  if (id === "d1") return 82; // Strong hook, good DPR
  if (id === "d2") return 96; // World-class LinkedIn post
  return 74; // Discord needs stronger open
};

const LOADING_STEPS = [
  "Initializing AI Engine...",
  "Analyzing Global Engagement Standards...",
  "Evaluating Hook Strength...",
  "Checking Cognitive Fluency...",
  "Calculating Viral Probability Score..."
];

export default function AIAuditor() {
  const [drafts, setDrafts] = useState<Draft[]>(DRAFTS);
  const [activeDraftId, setActiveDraftId] = useState<string>(DRAFTS[0].id);
  const [isAuditing, setIsAuditing] = useState(false);
  const [loadingStepIndex, setLoadingStepIndex] = useState(0);

  const activeDraft = drafts.find(d => d.id === activeDraftId)!;

  // Handle Loading Simulation
  useEffect(() => {
    if (isAuditing) {
      let currentStep = 0;
      const interval = setInterval(() => {
        currentStep++;
        if (currentStep < LOADING_STEPS.length) {
          setLoadingStepIndex(currentStep);
        } else {
          clearInterval(interval);
          // Finish Audit
          setDrafts(prev => prev.map(d => 
            d.id === activeDraftId ? { ...d, score: GET_MOCK_SCORE(d.id) } : d
          ));
          setIsAuditing(false);
          setLoadingStepIndex(0);
        }
      }, 500); // 2.5 seconds total loading time (5 steps * 500ms)

      return () => clearInterval(interval);
    }
  }, [isAuditing, activeDraftId]);

  const runAudit = () => {
    setIsAuditing(true);
  };

  const approvePost = () => {
    // Mock approval
    alert(`Post '${activeDraft.title}' approved and queued for publishing!`);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto h-[calc(100vh-8rem)] flex flex-col">
      <div>
        <h1 className="text-3xl font-bold text-text-light flex items-center gap-3">
          <Sparkles className="text-gold w-8 h-8" />
          AI Content Auditor
        </h1>
        <p className="text-text-main mt-1 text-lg">Quality control gatekeeper against Global Engagement Standards</p>
      </div>

      <div className="flex-1 flex gap-6 min-h-0">
        
        {/* LEFT PANEL: Draft Pipeline */}
        <div className="w-1/3 flex flex-col gap-4 overflow-y-auto pr-2 custom-scrollbar">
          <h3 className="font-bold text-text-light uppercase tracking-wider text-sm mb-2">Pending Drafts</h3>
          
          <div className="space-y-3">
            {drafts.map((draft) => {
              const isActive = activeDraftId === draft.id;
              const hasBeenAudited = draft.score !== null;

              return (
                <motion.div
                  key={draft.id}
                  onClick={() => !isAuditing && setActiveDraftId(draft.id)}
                  className={`relative p-5 rounded-xl border cursor-pointer transition-all duration-300 overflow-hidden group
                    ${isActive 
                      ? 'bg-charcoal-deep border-gold shadow-[0_0_15px_rgba(255,215,0,0.1)]' 
                      : 'bg-[#121212] border-charcoal-light hover:border-gold/50'
                    }
                    ${isAuditing ? 'opacity-50 cursor-not-allowed' : ''}
                  `}
                >
                  {/* Active highlight bar */}
                  {isActive && (
                    <motion.div layoutId="active-draft" className="absolute left-0 top-0 bottom-0 w-1 bg-gold" />
                  )}

                  <div className="flex justify-between items-start mb-3">
                    <span className={`text-xs px-2 py-1 rounded-md font-bold uppercase tracking-wider
                      ${draft.platform === 'Instagram' ? 'bg-pink-500/10 text-pink-400 border border-pink-500/20' : 
                        draft.platform === 'LinkedIn' ? 'bg-blue-600/10 text-blue-400 border border-blue-600/20' : 
                        'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'}`}
                    >
                      {draft.platform}
                    </span>
                    {hasBeenAudited && (
                      <span className="flex items-center gap-1 text-xs text-gold bg-gold/10 px-2 py-1 rounded-md">
                        <CheckCircle className="w-3 h-3" /> Audited
                      </span>
                    )}
                  </div>
                  <h4 className={`font-bold transition-colors ${isActive ? 'text-text-light' : 'text-text-main group-hover:text-text-light'}`}>
                    {draft.title}
                  </h4>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* RIGHT PANEL: Audit Engine */}
        <div className="flex-1 bg-[#121212] border border-charcoal-light rounded-2xl p-8 flex flex-col relative overflow-hidden shadow-2xl">
          {/* Subtle Background Glow */}
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-gold/5 blur-[100px] rounded-full pointer-events-none"></div>

          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-2xl font-bold text-text-light">{activeDraft.title}</h2>
              <p className="text-text-main text-sm mt-1">{activeDraft.platform} • Pending AI Review</p>
            </div>
            
            {activeDraft.score === null && !isAuditing && (
              <button 
                onClick={runAudit}
                className="bg-gold hover:bg-gold-hover text-[#121212] font-bold px-6 py-3 rounded-xl flex items-center gap-2 transition-all shadow-lg shadow-gold/20 hover:scale-105 active:scale-95"
              >
                <Sparkles className="w-5 h-5" />
                Run Audit
              </button>
            )}
          </div>

          <div className="bg-[#1a1a1a] border border-charcoal-mid rounded-xl p-5 mb-8 shadow-inner relative">
            <div className="absolute -top-3 left-4 bg-[#121212] px-2 text-xs font-bold text-text-main uppercase tracking-widest">Raw Script</div>
            <p className="text-text-light leading-relaxed text-lg font-medium whitespace-pre-wrap">
              {activeDraft.content}
            </p>
          </div>

          {/* Dynamic Content Area: Auditing State vs Results */}
          <div className="flex-1 flex flex-col justify-center relative min-h-[300px]">
            <AnimatePresence mode="wait">
              
              {/* STATE 1: Unaudited & Waiting */}
              {!isAuditing && activeDraft.score === null && (
                <motion.div 
                  key="waiting"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="absolute inset-0 flex flex-col items-center justify-center text-center"
                >
                  <FileText className="w-16 h-16 text-charcoal-mid mb-4" />
                  <h3 className="text-xl font-bold text-text-main">Ready for AI Analysis</h3>
                  <p className="text-text-main/70 max-w-md mt-2">
                    Click 'Run Audit' to validate this content against Global Engagement Standards, check hook strength, and calculate viral probability.
                  </p>
                </motion.div>
              )}

              {/* STATE 2: Auditing Simulation */}
              {isAuditing && (
                <motion.div 
                  key="auditing"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 flex flex-col items-center justify-center text-center"
                >
                  <div className="relative mb-8">
                    <div className="absolute inset-0 bg-gold/20 blur-xl rounded-full animate-pulse"></div>
                    <Loader2 className="w-16 h-16 text-gold animate-spin relative z-10" />
                  </div>
                  <h3 className="text-xl font-bold text-text-light animate-pulse">
                    {LOADING_STEPS[loadingStepIndex]}
                  </h3>
                  
                  {/* Progress Bar */}
                  <div className="w-64 h-2 bg-charcoal-deep rounded-full mt-6 overflow-hidden">
                    <motion.div 
                      className="h-full bg-gold"
                      initial={{ width: "0%" }}
                      animate={{ width: `${((loadingStepIndex + 1) / LOADING_STEPS.length) * 100}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </motion.div>
              )}

              {/* STATE 3: Audit Results */}
              {!isAuditing && activeDraft.score !== null && (
                <motion.div 
                  key="results"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute inset-0 flex gap-8"
                >
                  {/* Score Gauge */}
                  <div className="flex flex-col items-center justify-center w-1/3 bg-charcoal-deep border border-charcoal-mid rounded-2xl p-6 shadow-inner">
                    <h4 className="text-text-main font-bold uppercase tracking-wider text-xs mb-6 text-center">Viral Probability</h4>
                    
                    <div className="relative flex items-center justify-center w-36 h-36">
                      <svg className="w-full h-full transform -rotate-90">
                        {/* Background track */}
                        <circle cx="72" cy="72" r="64" stroke="rgba(42,54,68,0.5)" strokeWidth="12" fill="transparent" />
                        {/* Progress ring */}
                        <motion.circle 
                          cx="72" 
                          cy="72" 
                          r="64" 
                          stroke="currentColor" 
                          strokeWidth="12" 
                          fill="transparent" 
                          strokeLinecap="round"
                          strokeDasharray={402} 
                          initial={{ strokeDashoffset: 402 }}
                          animate={{ strokeDashoffset: 402 - (402 * activeDraft.score) / 100 }}
                          transition={{ duration: 1.5, ease: "easeOut" }}
                          className={activeDraft.score >= 80 ? "text-gold" : activeDraft.score >= 60 ? "text-yellow-500" : "text-danger"} 
                        />
                      </svg>
                      <div className="absolute flex flex-col items-center">
                        <span className={`text-4xl font-bold ${activeDraft.score >= 80 ? "text-gold" : activeDraft.score >= 60 ? "text-yellow-500" : "text-danger"}`}>
                          {activeDraft.score}
                        </span>
                        <span className="text-text-main text-xs">/ 100</span>
                      </div>
                    </div>

                    <div className="mt-8 text-center">
                      <button 
                        onClick={approvePost}
                        disabled={activeDraft.score < 80}
                        className={`w-full py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all
                          ${activeDraft.score >= 80 
                            ? "bg-success/20 text-success border border-success hover:bg-success hover:text-[#121212] shadow-[0_0_15px_rgba(16,185,129,0.3)]" 
                            : "bg-charcoal-mid text-text-main border border-charcoal-light cursor-not-allowed"}`}
                      >
                        {activeDraft.score >= 80 ? (
                          <>
                            <Check className="w-5 h-5" /> Approve for Publishing
                          </>
                        ) : (
                          <>
                            <AlertTriangle className="w-5 h-5" /> Score Too Low
                          </>
                        )}
                      </button>
                      {activeDraft.score < 80 && (
                        <p className="text-xs text-danger mt-2">Requires minimum score of 80 to approve.</p>
                      )}
                    </div>
                  </div>

                  {/* Feedback Blocks */}
                  <div className="w-2/3 flex flex-col gap-4 overflow-y-auto pr-2 custom-scrollbar">
                    <FeedbackCard 
                      title="Hook Strength" 
                      content={activeDraft.feedback!.hook} 
                      type={activeDraft.feedback!.hook.includes('Warning') ? 'warning' : 'success'}
                    />
                    <FeedbackCard 
                      title="Readability" 
                      content={activeDraft.feedback!.readability} 
                      type="success"
                    />
                    <FeedbackCard 
                      title="Call-to-Action (CTA)" 
                      content={activeDraft.feedback!.cta} 
                      type={activeDraft.feedback!.cta.includes('Missing') ? 'warning' : 'success'}
                    />
                  </div>

                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

function FeedbackCard({ title, content, type }: { title: string, content: string, type: 'warning' | 'success' }) {
  return (
    <div className={`p-4 rounded-xl border relative overflow-hidden bg-charcoal-deep/50 
      ${type === 'warning' ? 'border-danger/30' : 'border-success/30'}`}
    >
      <div className={`absolute left-0 top-0 bottom-0 w-1 ${type === 'warning' ? 'bg-danger' : 'bg-success'}`}></div>
      <h5 className="font-bold text-text-light mb-1 flex items-center gap-2">
        {type === 'warning' ? <AlertTriangle className="w-4 h-4 text-danger" /> : <CheckCircle className="w-4 h-4 text-success" />}
        {title}
      </h5>
      <p className={`text-sm leading-relaxed ${type === 'warning' ? 'text-danger/90' : 'text-text-main'}`}>
        {content}
      </p>
    </div>
  );
}
