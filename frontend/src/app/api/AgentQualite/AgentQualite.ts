import api from "@/lib/axios";

// ➔ GET all agents
export const getAgents = async () => {
  const res = await api.get("/AgentsQualite");
  return res.data;
};

// ➔ POST create agent
export const createAgent = async (agentData: FormData) => {
  const res = await api.post("/AgentsQualite/CreateAgentQualite", agentData);
  return res.data;
};

// ➔ PUT update chefEquipe
export const updateChefEquipe = async (matricule: string, chefEquipe: string) => {
  const res = await api.put(`/AgentsQualite/editChef/${matricule}`, { chefEquipe });
  return res.data;
};

// ➔ PUT update numEquipe
export const updateNumEquipe = async (matricule: string, numEquipe: number) => {
  const res = await api.put(`/AgentsQualite/editNum/${matricule}`, { numEquipe });
  return res.data;
};

// ➔ DELETE agent by matricule
export const deleteAgent = async (matricule: string) => {
  const res = await api.delete(`/AgentsQualite/delete/${matricule}`);
  return res.data;
};
