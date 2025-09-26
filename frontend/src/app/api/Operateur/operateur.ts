import api from "@/lib/axios";

// ➔ GET all operateurs
export const getOperateurs = async () => {
  const res = await api.get("/Operateur");
  return res.data;
};

// ➔ POST create operateur
export const createOperateur = async (operateurData) => {
  const res = await api.post("/Operateur/CreateOperateur", operateurData);
  return res.data;
};

// ➔ PUT update operateur by matricule
export const updateOperateur = async (matricule, operateurData) => {
  const res = await api.put(`/Operateur/edit/${matricule}`, operateurData);
  return res.data;
};

// ➔ DELETE operateur by matricule
export const deleteOperateur = async (matricule) => {
  const res = await api.delete(`/Operateur/delete/${matricule}`);
  return res.data;
};
