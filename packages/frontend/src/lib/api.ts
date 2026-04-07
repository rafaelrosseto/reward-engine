import type { Rule } from "@reward-engine/shared";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:3000";


export const rulesApi = {
  async getAll(): Promise<Rule[]> {
    const res = await fetch(`${API_BASE}/rules`);
    if (!res.ok) throw new Error("Failed to fetch rules");
    return res.json();
  },

  async create(rule: Omit<Rule, "id">): Promise<Rule> {
    const res = await fetch(`${API_BASE}/rules`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(rule),
    });
    if (!res.ok) throw new Error("Failed to create rule");
    return res.json();
  },

  async update(id: string, rule: Partial<Rule>): Promise<Rule> {
    const res = await fetch(`${API_BASE}/rules/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(rule),
    });
    if (!res.ok) throw new Error("Failed to update rule");
    return res.json();
  },

  async delete(id: string): Promise<{ success: boolean }> {
    const res = await fetch(`${API_BASE}/rules/${id}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("Failed to delete rule");
    return res.json();
  },
};

export const employeesApi = {
  async getAll(): Promise<any[]> {
    const res = await fetch(`${API_BASE}/employees`);
    if (!res.ok) throw new Error("Failed to fetch employees");
    return res.json();
  },
  async getById(id: string): Promise<any> {
    const res = await fetch(`${API_BASE}/employees/${id}`);
    if (!res.ok) throw new Error("Failed to fetch employee");
    return res.json();
  },
};

