import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Trophy,
  Settings,
  Users,
  Zap,
  ChevronRight,
  Plus,

  type LucideIcon,
  Trash2,
  Edit,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Rule, Employee } from "@reward-engine/shared";
import { rulesApi, employeesApi } from "./lib/api";

import { RuleModal } from "./components/RuleModal";
import { ConfirmDialog } from "./components/ConfirmDialog";
import { Toaster, toast } from "sonner";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const NavItem = ({
  icon: Icon,
  label,
  active = false,
  onClick,
}: {
  icon: LucideIcon;
  label: string;
  active?: boolean;
  onClick?: () => void;
}) => (
  <button
    onClick={onClick}
    className={cn(
      "flex items-center gap-3 px-4 py-2 rounded-xl transition-all duration-300 w-full group text-left",
      active
        ? "glass-accent text-white"
        : "text-zinc-500 hover:text-white hover:bg-white/5"
    )}
  >
    <Icon
      className={cn(
        "w-5 h-5",
        active ? "text-primary" : "group-hover:scale-110 duration-300"
      )}
    />
    <span className="font-medium text-sm">{label}</span>
  </button>
);


const Header = () => (
  <header className="flex items-center justify-end px-8 py-6 border-b border-white/5 sticky top-0 z-50 glass gap-6">
    <div className="flex items-center gap-4">
      <div className="px-4 py-1.5 rounded-full bg-zinc-900 border border-white/5 text-[10px] font-black text-zinc-500 tracking-widest">
        API STATUS: <span className="text-emerald-500 ml-1">ONLINE</span>
      </div>
      <div className="w-10 h-10 rounded-full border border-white/10 p-0.5 relative group cursor-pointer">
        <div className="absolute inset-0 bg-primary/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
        <img
          src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix"
          className="w-full h-full rounded-full bg-zinc-800 relative z-10"
        />
      </div>
    </div>
  </header>
);

const RulesCatalogView = () => {

  const [rules, setRules] = useState<Rule[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRule, setEditingRule] = useState<Rule | null>(null);
  const [isDeleting, setIsDeleting] = useState<Rule | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

  const fetchRules = async () => {
    try {
      setLoading(true);
      const data = await rulesApi.getAll();
      setRules(data);
      setError(null);
    } catch {
      setError("Failed to load rules. Is the backend running?");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRules();
  }, []);

  const handleSave = async (ruleData: Omit<Rule, "id"> | Rule) => {
    try {
      setActionLoading(true);
      if ("id" in ruleData) {
        await rulesApi.update(ruleData.id, ruleData);
      } else {
        await rulesApi.create(ruleData);
      }
      await fetchRules();
      setIsModalOpen(false);
      setEditingRule(null);
      toast.success(editingRule ? "Rule updated successfully" : "Rule created successfully");
    } catch {
      toast.error("Failed to save rule");

    } finally {
      setActionLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!isDeleting) return;
    try {
      setActionLoading(true);
      await rulesApi.delete(isDeleting.id);
      await fetchRules();
      setIsDeleting(null);
      toast.success("Rule deleted successfully");
    } catch {
      toast.error("Failed to delete rule");

    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      <div className="flex items-end justify-between">
        <div className="space-y-1">
          <h2 className="text-3xl font-bold gradient-text">Overview</h2>
          <p className="text-zinc-500 font-medium tracking-tight">
            Configure dynamic rewards based on real-time event triggers.
          </p>
        </div>
        <button
          onClick={() => {
            setEditingRule(null);
            setIsModalOpen(true);
          }}
          className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-2xl font-bold transition-all shadow-xl shadow-primary/20 hover:-translate-y-1 active:translate-y-0"
        >
          <Plus className="w-5 h-5" />
          <span>New Rule</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { label: "Active Rules", value: rules.length, icon: Settings, color: "text-primary" },
          { label: "Total Points Pool", value: rules.reduce((acc, r) => acc + r.points, 0), icon: Trophy, color: "text-amber-500" },
          { label: "System Uptime", value: "99.9%", icon: Zap, color: "text-emerald-500" },
        ].map((stat, i) => (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            key={stat.label}
            className="p-6 rounded-3xl bg-white/5 border border-white/5 hover:border-white/10 transition-all group relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="flex justify-between items-start mb-4 relative z-10">
              <div className={cn("p-3 rounded-2xl bg-zinc-900 shadow-inner group-hover:scale-110 transition-transform duration-500", stat.color)}>
                <stat.icon className="w-6 h-6" />
              </div>
            </div>
            <div className="relative z-10">
              <p className="text-zinc-500 font-bold text-[10px] uppercase tracking-widest mb-1">
                {stat.label}
              </p>
              <p className="text-4xl font-black tabular-nums tracking-tighter">
                {stat.value}
              </p>
            </div>
          </motion.div>
        ))}
      </div>


      <div className="space-y-4">
        <h3 className="text-xl font-bold px-1">Rules Catalog</h3>
        
        {loading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <Loader2 className="w-8 h-8 text-primary animate-spin" />
            <p className="text-zinc-500 font-medium">Syncing with Jolly Engine...</p>
          </div>
        ) : error ? (
          <div className="glass-accent p-8 rounded-3xl flex items-center gap-4 border-destructive/20 bg-destructive/5">
            <AlertCircle className="w-8 h-8 text-destructive" />
            <div>
              <p className="font-bold text-white">Connection Error</p>
              <p className="text-zinc-400 text-sm font-medium">{error}</p>
            </div>
            <button 
              onClick={fetchRules}
              className="ml-auto px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors font-bold text-sm"
            >
              Retry
            </button>
          </div>
        ) : (
          <div className="grid gap-4">
            <AnimatePresence mode="popLayout">
              {rules.map((rule, i) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.05 }}
                  key={rule.id}
                  className="group flex items-center justify-between p-5 rounded-2xl glass hover:bg-white/5 transition-all cursor-pointer border border-white/5 hover:border-white/10"
                >
                  <div className="flex items-center gap-5">
                    <div className="w-14 h-14 rounded-2xl bg-zinc-900 flex items-center justify-center font-black text-xl text-primary italic shadow-inner">
                      R
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">{rule.name}</h4>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-[10px] bg-zinc-800 text-zinc-400 px-2 py-0.5 rounded-full font-black uppercase tracking-widest">
                          {rule.eventType}
                        </span>
                        <span className="text-[10px] text-zinc-600 font-bold uppercase tracking-wider">
                          {rule.condition.field} {rule.condition.operator} {rule.condition.value}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-8">
                    <div className="text-right flex flex-col items-end">
                      <p className="text-2xl font-black text-white tabular-nums tracking-tighter">
                        +{rule.points}
                      </p>
                      <p className="text-[10px] text-zinc-500 font-black uppercase tracking-[0.2em]">
                        Points
                      </p>
                    </div>
                    
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setEditingRule(rule);
                          setIsModalOpen(true);
                        }}
                        className="p-3 rounded-xl bg-white/5 hover:bg-primary/20 text-zinc-400 hover:text-primary transition-all"
                      >
                        <Edit className="w-5 h-5" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setIsDeleting(rule);
                        }}
                        className="p-3 rounded-xl bg-white/5 hover:bg-destructive/20 text-zinc-400 hover:text-destructive transition-all"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                    
                    <ChevronRight className="w-5 h-5 text-zinc-800 group-hover:text-zinc-600 transition-colors" />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {!rules.length && (
              <div className="py-20 flex flex-col items-center justify-center glass rounded-3xl border-dashed border-white/10">
                <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-4">
                  <Settings className="w-10 h-10 text-zinc-800" />
                </div>
                <h4 className="font-bold text-zinc-500">No rules configured yet.</h4>
                <p className="text-zinc-600 text-sm font-medium">Click 'New Rule' to get started.</p>
              </div>
            )}
          </div>
        )}
      </div>

      <RuleModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingRule(null);
        }}
        onSave={handleSave}
        rule={editingRule}
        isLoading={actionLoading}
      />

      <ConfirmDialog
        isOpen={!!isDeleting}
        onClose={() => setIsDeleting(null)}
        onConfirm={handleDelete}
        title="Delete Rule"
        description={`Are you sure you want to delete "${isDeleting?.name}"? This action cannot be undone.`}
        isLoading={actionLoading}
      />
    </div>
  );
};

const EmployeesView = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const data = await employeesApi.getAll();
      setEmployees(data);
    } catch {
      setError("Failed to load employees.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      <div className="space-y-1">
        <h2 className="text-3xl font-bold gradient-text">Employee Directory</h2>
        <p className="text-zinc-500 font-medium tracking-tight">
          Manage employee participation and tracked point balances.
        </p>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <Loader2 className="w-8 h-8 text-primary animate-spin" />
          <p className="text-zinc-500 font-medium">Loading balances...</p>
        </div>
      ) : error ? (
        <div className="glass-accent p-8 rounded-3xl flex items-center gap-4 border-destructive/20 bg-destructive/5">
          <AlertCircle className="w-8 h-8 text-destructive" />
          <p className="text-zinc-400 text-sm font-medium">{error}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {employees.map((emp, i) => (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.02 }}
              key={emp.id}
              className="group p-5 rounded-3xl bg-white/5 border border-white/5 hover:border-primary/20 hover:bg-primary/[0.02] transition-all relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <Users className="w-12 h-12" />
              </div>

              <div className="flex items-start gap-4 mb-6">
                <div className="relative">
                  <div className="absolute inset-0 bg-primary/20 rounded-2xl blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
                  <img 
                    src={`https://api.dicebear.com/7.x/miniavs/svg?seed=${emp.name}`}
                    alt={emp.name}
                    className="w-14 h-14 rounded-2xl bg-zinc-900 border border-white/10 relative z-10 p-1"
                  />
                  <div className="absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-emerald-500 border-2 border-zinc-950 z-20 shadow-lg" />
                </div>
                <div className="pt-1">
                  <h4 className="font-bold text-lg text-white group-hover:text-primary transition-colors line-clamp-1">{emp.name}</h4>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-zinc-500 font-black uppercase tracking-widest">ID: {emp.id.slice(0, 8)}</span>
                    <span className="w-1 h-1 rounded-full bg-zinc-700" />
                    <span className="text-[10px] text-emerald-500 font-black uppercase tracking-widest">Active</span>
                  </div>
                </div>
              </div>

              <div className="flex items-end justify-between">
                <div>
                  <p className="text-[10px] text-zinc-500 font-black uppercase tracking-[0.2em] mb-1">Point Balance</p>
                  <div className="flex items-center gap-2">
                    <span className="text-3xl font-black text-white tabular-nums tracking-tighter">
                      {emp.pointBalance}
                    </span>
                    <Trophy className="w-5 h-5 text-amber-500 animate-pulse" />
                  </div>
                </div>
                <div className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/5 text-[10px] font-black text-zinc-400 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-all translate-x-4 group-hover:translate-x-0">
                  View Profile
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      )}
    </div>
  );
};


function App() {
  const [currentView, setCurrentView] = useState<"rules" | "employees">("rules");

  return (
    <div className="min-h-screen bg-background text-foreground flex subtle-grid">
      <aside className="w-72 border-r border-white/5 hidden lg:flex flex-col glass overflow-hidden shrink-0">
        <div className="p-8 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">Jolly Engine</h1>
              <p className="text-[10px] text-zinc-500 font-black uppercase tracking-widest">
                REWARD ENGINE v1.0
              </p>
            </div>
          </div>
        </div>
        <div className="p-6 space-y-2">
          <NavItem 
            icon={Settings} 
            label="Rules Catalog" 
            active={currentView === "rules"} 
            onClick={() => setCurrentView("rules")}
          />
          <NavItem 
            icon={Users} 
            label="Employees" 
            active={currentView === "employees"} 
            onClick={() => setCurrentView("employees")}
          />
        </div>

        <div className="mt-auto p-6">
          <div className="p-5 rounded-3xl bg-primary/5 border border-primary/10 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-150 duration-500">
              <Zap className="w-12 h-12 text-primary" />
            </div>
            <p className="text-[10px] font-black text-primary mb-3 tracking-widest uppercase">
              System Health
            </p>
            <div className="space-y-1">
              <p className="text-xs text-zinc-500 font-bold">
                API: <span className="text-emerald-500 ml-1 uppercase">SYNCED</span>
              </p>
              <p className="text-xs text-zinc-500 font-bold">
                LATENCY: <span className="text-white ml-1 font-mono">12ms</span>
              </p>
            </div>
          </div>
        </div>
      </aside>

      <main className="flex-1 min-w-0 flex flex-col h-screen overflow-hidden">
        <Header />
        <div className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              {currentView === "rules" ? <RulesCatalogView /> : <EmployeesView />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
      <Toaster position="top-center" richColors theme="dark" />
    </div>
  );
}


export default App;
