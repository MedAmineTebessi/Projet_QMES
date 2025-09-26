import api from "@/lib/axios";

// ➔ GET all défauts
export const getDefauts = async () => {
  const res = await api.get("/Defaut");
  return res.data;
};

// ➔ POST create defaut
export const createDefaut = async (defautData) => {
  const res = await api.post("/Defaut/CreateDefaut", defautData);
  return res.data;
};

// ➔ PUT update defaut by ID
export const updateDefaut = async (id, defautData) => {
  const res = await api.put(`/Defaut/edit/${id}`, defautData);
  return res.data;
};

// ➔ DELETE defaut by ID
export const deleteDefaut = async (id) => {
  const res = await api.delete(`/Defaut/delete/${id}`);
  return res.data;
};
