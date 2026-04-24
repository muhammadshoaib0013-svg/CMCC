"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, Clock, Upload, Link as LinkIcon, AlertCircle, X, CheckSquare, Image as ImageIcon } from "lucide-react";

// Mock tasks based on AskLumenAI DPR
const initialTasks = [
  { id: "1", title: "Post Week 2 IG Reel - ChatGPT vs LumenAI", status: "PENDING", dueDate: "Today 2:00 PM" },
  { id: "2", title: "Engage in 5 Reddit PhD Communities", status: "COMPLETED", dueDate: "Today 10:00 AM", proofUrl: "https://reddit.com/r/MachineLearning/comments/xyz" },
  { id: "3", title: "Review Discord Onboarding Flow", status: "PENDING", dueDate: "Today 5:00 PM" },
];

export default function MemberWorkspace() {
  const [tasks, setTasks] = useState(initialTasks);
  const [activeTaskForProof, setActiveTaskForProof] = useState<string | null>(null);
  const [proofUrl, setProofUrl] = useState("");
  const [proofFile, setProofFile] = useState<File | null>(null);

  const handleStatusChangeClick = (id: string, currentStatus: string) => {
    if (currentStatus === "PENDING") {
      setActiveTaskForProof(id);
    }
  };

  const submitProof = () => {
    if (!proofUrl && !proofFile) return;
    
    // In a real app, upload the file or save the URL here.
    setTasks(tasks.map(t => 
      t.id === activeTaskForProof 
        ? { ...t, status: "COMPLETED", proofUrl: proofUrl || "uploaded-file-url" } 
        : t
    ));
    setActiveTaskForProof(null);
    setProofUrl("");
    setProofFile(null);
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-text-light flex items-center gap-3">
          <CheckSquare className="text-gold w-8 h-8" />
          Execution Hub
        </h1>
        <p className="text-text-main mt-2 text-lg">Daily Non-Negotiable Checklist — AskLumenAI DPR</p>
      </div>

      <div className="bg-[#121212] border border-charcoal-light rounded-2xl p-8 shadow-xl">
        <div className="flex items-center justify-between mb-6 pb-6 border-b border-charcoal-mid">
          <h2 className="text-xl font-bold text-text-light">Today's Missions</h2>
          <div className="bg-charcoal-deep px-4 py-2 rounded-lg border border-charcoal-light flex items-center gap-2 shadow-inner">
            <CheckCircle className="text-success w-5 h-5" />
            <span className="text-text-light font-bold">
              {tasks.filter(t => t.status === "COMPLETED").length} / {tasks.length} Completed
            </span>
          </div>
        </div>

        <div className="space-y-4">
          {tasks.map((task) => {
            const isCompleted = task.status === "COMPLETED";

            return (
              <motion.div 
                key={task.id}
                layout
                className={`group relative overflow-hidden rounded-xl border transition-all duration-300 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4
                  ${isCompleted 
                    ? 'bg-charcoal-deep/50 border-success/30' 
                    : 'bg-[#1a1a1a] border-charcoal-light hover:border-gold/50 shadow-md hover:shadow-gold/5'}`}
              >
                {/* Active Indicator Line */}
                {!isCompleted && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-gold opacity-0 group-hover:opacity-100 transition-opacity"></div>
                )}
                {isCompleted && (
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-success"></div>
                )}

                <div className="flex items-start gap-4">
                  <button 
                    onClick={() => handleStatusChangeClick(task.id, task.status)}
                    disabled={isCompleted}
                    className={`mt-1 flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors
                      ${isCompleted 
                        ? 'border-success bg-success/20 text-success' 
                        : 'border-charcoal-light hover:border-gold group-hover:border-gold text-transparent hover:text-gold/50 cursor-pointer'}`}
                  >
                    <CheckCircle className="w-4 h-4" />
                  </button>
                  
                  <div>
                    <h3 className={`font-bold text-lg transition-colors
                      ${isCompleted ? 'text-text-main line-through' : 'text-text-light'}`}
                    >
                      {task.title}
                    </h3>
                    <div className="flex items-center gap-4 mt-2">
                      <div className="flex items-center gap-1.5 text-sm text-text-main">
                        <Clock className="w-4 h-4" />
                        <span>{task.dueDate}</span>
                      </div>
                      
                      {isCompleted && task.proofUrl && (
                        <div className="flex items-center gap-1.5 text-sm text-success bg-success/10 px-2 py-0.5 rounded-md border border-success/20">
                          <CheckCircle className="w-3.5 h-3.5" />
                          <span>Verified</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex-shrink-0 sm:self-center ml-10 sm:ml-0">
                  {isCompleted ? (
                    <span className="inline-flex font-bold text-xs px-3 py-1.5 rounded-lg bg-success/10 text-success border border-success/20">
                      COMPLETED
                    </span>
                  ) : (
                    <button 
                      onClick={() => handleStatusChangeClick(task.id, task.status)}
                      className="bg-gold/10 hover:bg-gold hover:text-[#121212] text-gold font-bold text-sm px-5 py-2.5 rounded-lg border border-gold/30 transition-all duration-300"
                    >
                      Submit Proof
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Proof of Work Validation Modal */}
      <AnimatePresence>
        {activeTaskForProof && (
          <div className="fixed inset-0 bg-[#0B0C10]/90 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-[#121212] border border-gold/30 shadow-2xl shadow-gold/10 rounded-2xl w-full max-w-lg overflow-hidden relative"
            >
              {/* Decorative top border */}
              <div className="h-1 w-full bg-gradient-to-r from-transparent via-gold to-transparent opacity-70"></div>

              <div className="p-8">
                <button 
                  onClick={() => setActiveTaskForProof(null)}
                  className="absolute top-4 right-4 text-text-main hover:text-white transition-colors bg-charcoal-mid/50 hover:bg-charcoal-mid p-2 rounded-full"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-gold/10 rounded-lg text-gold">
                    <AlertCircle className="w-6 h-6" />
                  </div>
                  <h3 className="text-2xl font-bold text-text-light">Proof of Work Required</h3>
                </div>
                
                <p className="text-text-main text-sm mb-8 leading-relaxed">
                  Zero trust policy active. You cannot check off <span className="text-text-light font-bold">"{tasks.find(t => t.id === activeTaskForProof)?.title}"</span> without validating your execution. Upload a screenshot or paste the live link below.
                </p>

                <div className="space-y-6">
                  {/* File Upload Zone */}
                  <div className="relative group">
                    <input 
                      type="file" 
                      id="file-upload" 
                      className="hidden" 
                      onChange={(e) => setProofFile(e.target.files?.[0] || null)}
                    />
                    <label 
                      htmlFor="file-upload"
                      className={`flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-xl cursor-pointer transition-all duration-300
                        ${proofFile ? 'border-success bg-success/5' : 'border-charcoal-light hover:border-gold bg-[#1a1a1a] hover:bg-charcoal-mid/50'}`}
                    >
                      {proofFile ? (
                        <>
                          <ImageIcon className="w-8 h-8 text-success mb-2" />
                          <span className="text-success font-bold text-sm">{proofFile.name}</span>
                          <span className="text-xs text-success/70 mt-1">Ready to submit</span>
                        </>
                      ) : (
                        <>
                          <Upload className="w-8 h-8 text-text-main group-hover:text-gold mb-2 transition-colors" />
                          <span className="text-text-light font-bold text-sm">Click to upload screenshot</span>
                          <span className="text-xs text-text-main mt-1">PNG, JPG or GIF (MAX. 5MB)</span>
                        </>
                      )}
                    </label>
                  </div>

                  <div className="flex items-center justify-center gap-4">
                    <div className="h-px bg-charcoal-light flex-1"></div>
                    <span className="text-text-main text-xs font-bold uppercase tracking-widest">OR</span>
                    <div className="h-px bg-charcoal-light flex-1"></div>
                  </div>

                  {/* URL Input */}
                  <div>
                    <label className="text-xs font-bold text-text-main uppercase tracking-wider mb-2 block">Paste Live Link</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                        <LinkIcon className="w-5 h-5 text-text-main" />
                      </div>
                      <input 
                        type="url"
                        value={proofUrl}
                        onChange={(e) => setProofUrl(e.target.value)}
                        placeholder="https://..."
                        className="w-full bg-[#1a1a1a] border border-charcoal-light hover:border-gold/50 rounded-xl pl-12 pr-4 py-4 text-text-light focus:outline-none focus:ring-1 focus:ring-gold focus:border-gold transition-all"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Bar */}
              <div className="p-6 bg-[#1a1a1a] border-t border-charcoal-light flex gap-4">
                <button 
                  onClick={() => setActiveTaskForProof(null)}
                  className="flex-1 py-3 px-4 font-bold text-text-main hover:text-text-light hover:bg-charcoal-mid rounded-xl transition-all"
                >
                  Cancel
                </button>
                <button 
                  onClick={submitProof}
                  disabled={!proofUrl && !proofFile}
                  className="flex-1 py-3 px-4 bg-gold hover:bg-gold-hover text-[#121212] font-bold rounded-xl transition-all shadow-lg shadow-gold/20 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none flex items-center justify-center gap-2"
                >
                  <CheckCircle className="w-5 h-5" />
                  Mark Completed
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
