import api from "@/lib/axios";

// ➔ GET all chefsEquipe
export const getChefsEquipe = async () => {
  const res = await api.get("/ChefEquipe");
  return res.data;
};

// ➔ POST create chefEquipe
export const createChefEquipe = async (chefEquipeData) => {
  const res = await api.post("/ChefEquipe/CreateChefEquipe", chefEquipeData);
  return res.data;
};

// ➔ PUT update chefEquipe by matricule
export const updateChefEquipe = async (matricule, chefEquipeData) => {
  const res = await api.put(`/ChefEquipe/edit/${matricule}`, chefEquipeData);
  return res.data;
};

// ➔ DELETE chefEquipe by matricule
export const deleteChefEquipe = async (matricule) => {
  const res = await api.delete(`/ChefEquipe/delete/${matricule}`);
  return res.data;
};
