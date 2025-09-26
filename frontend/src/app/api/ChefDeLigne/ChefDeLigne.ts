import api from "@/lib/axios";

// ➔ GET all chefsDeLigne
export const getChefsDeLigne = async () => {
  const res = await api.get("/ChefDeLigne");
  return res.data;
};

// ➔ POST create chefDeLigne
export const createChefDeLigne = async (chefDeLigneData) => {
  const res = await api.post("/ChefDeLigne/CreateChefDeLigne", chefDeLigneData);
  return res.data;
};

// ➔ PUT update chefDeLigne by matricule
export const updateChefDeLigne = async (matricule, chefDeLigneData) => {
  const res = await api.put(`/ChefDeLigne/edit/${matricule}`, chefDeLigneData);
  return res.data;
};

// ➔ DELETE chefDeLigne by matricule
export const deleteChefDeLigne = async (matricule) => {
  const res = await api.delete(`/ChefDeLigne/delete/${matricule}`);
  return res.data;
};
