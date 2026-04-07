import { motion, AnimatePresence } from "framer-motion";
import { X, Save } from "lucide-react";
import { type Rule } from "@reward-engine/shared";
import { useState, useEffect } from "react";

interface RuleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (rule: Omit<Rule, "id"> | Rule) => Promise<void>;
  rule?: Rule | null;
  isLoading?: boolean;
}

const defaultRule: Omit<Rule, "id"> = {
  name: "",
  eventType: "clock_in",
  condition: {
    field: "",
    operator: "eq",
    value: "",
  },
  points: 0,
};


export const RuleModal = ({
  isOpen,
  onClose,
  onSave,
  rule,
  isLoading,
}: RuleModalProps) => {
  const [formData, setFormData] = useState<Omit<Rule, "id"> | Rule>(defaultRule);

  useEffect(() => {
    setFormData(rule || defaultRule);
  }, [rule, isOpen]);


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await onSave(formData);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-md z-100"
          />
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-lg glass z-101 shadow-2xl"
          >
            <div className="flex flex-col h-full">
              <header className="p-6 border-b border-white/5 flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight">
                    {rule ? "Edit Rule" : "Create New Rule"}
                  </h2>
                  <p className="text-sm text-zinc-500 font-medium">
                    Configure how rewards are triggered.
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 rounded-xl hover:bg-white/5 transition-colors text-zinc-500 hover:text-white"
                >
                  <X className="w-6 h-6" />
                </button>
              </header>

              <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-8">
                <div className="space-y-4">
                  <label className="block">
                    <span className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2 block">
                      Rule Name
                    </span>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Early Bird Special"
                      className="w-full px-5 py-3 rounded-2xl bg-white/5 border border-white/5 focus:border-primary/50 focus:ring-4 focus:ring-primary/20 outline-none transition-all placeholder:text-zinc-600"
                    />
                  </label>

                   <label className="block">
                    <span className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-2 block">
                      Event Type
                    </span>
                    <select
                      required
                      value={formData.eventType}
                      onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                      className="w-full px-5 py-3 rounded-2xl bg-white/5 border border-white/5 focus:border-primary/50 outline-none transition-all appearance-none cursor-pointer"
                    >
                      <option value="clock_in">Clock In</option>
                      <option value="clock_out">Clock Out</option>
                      <option value="note_added">Note Added</option>
                    </select>
                  </label>

                </div>

                <div className="space-y-4 p-6 rounded-3xl bg-primary/5 border border-primary/10">
                  <h3 className="text-sm font-bold text-primary flex items-center gap-2">
                    Condition Configuration
                  </h3>
                  
                  <div className="space-y-6">
                    <label className="block">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-2 block">
                        Target Field
                      </span>
                       <input
                        type="text"
                        required
                        value={formData.condition.field}
                        onChange={(e) => setFormData({ 
                          ...formData, 
                          condition: { ...formData.condition, field: e.target.value } 
                        })}
                        placeholder="metadata.correctclockinmethod"
                        className="w-full px-5 py-3.5 rounded-2xl bg-zinc-900 border border-white/5 outline-none placeholder:text-zinc-700 text-base transition-all focus:ring-2 focus:ring-primary/20"
                      />
                    </label>

                    <label className="block">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-2 block">
                        Comparison Operator
                      </span>
                      <select
                        value={formData.condition.operator}
                        onChange={(e) => setFormData({ 
                          ...formData, 
                          condition: { ...formData.condition, operator: e.target.value as Rule['condition']['operator'] } 
                        })}

                        className="w-full px-5 py-3.5 rounded-2xl bg-zinc-900 border border-white/5 outline-none appearance-none cursor-pointer text-base transition-all focus:ring-2 focus:ring-primary/20"
                      >
                        <option value="eq">Equal</option>
                        <option value="gt">Greater Than</option>
                        <option value="lt">Less Than</option>
                        <option value="gte">GTE</option>
                        <option value="lte">LTE</option>
                        <option value="contains">Contains</option>
                      </select>
                    </label>
                  </div>


                  <label className="block">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 mb-2 block">
                      Value
                    </span>
                     <input
                      type="text"
                      required
                      value={formData.condition.value?.toString() || ""}
                      onChange={(e) => setFormData({ 
                        ...formData, 
                        condition: { ...formData.condition, value: e.target.value } 
                      })}
                      placeholder="true"
                      className="w-full px-5 py-3.5 rounded-2xl bg-zinc-900 border border-white/5 outline-none placeholder:text-zinc-700 text-base transition-all focus:ring-2 focus:ring-primary/20"
                    />



                  </label>
                </div>

                <label className="block">
                  <span className="text-xs font-bold uppercase tracking-widest mb-2 block text-amber-500">
                    Reward Points
                  </span>

                  <input
                    type="number"
                    required
                    value={formData.points}
                    onChange={(e) => setFormData({ ...formData, points: parseInt(e.target.value) })}
                    className="w-full px-5 py-3 rounded-2xl bg-white/5 border border-white/5 focus:border-amber-500/50 focus:ring-4 focus:ring-amber-500/20 outline-none transition-all font-bold text-xl"
                  />
                </label>
              </form>

              <footer className="p-6 border-t border-white/5 bg-white/5 flex gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 px-6 py-3 rounded-2xl bg-white/5 hover:bg-white/10 font-bold transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={isLoading}
                  className="flex-1 px-6 py-3 rounded-2xl bg-primary hover:bg-primary/90 text-white font-bold transition-all shadow-xl shadow-primary/20 flex items-center justify-center gap-2 group disabled:opacity-50"
                >
                  {isLoading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <Save className="w-5 h-5 group-hover:scale-110 transition-transform" />
                      <span>{rule ? "Update Rule" : "Create Rule"}</span>
                    </>
                  )}
                </button>
              </footer>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
