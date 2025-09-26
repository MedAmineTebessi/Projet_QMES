const ChefDeLigne = require("../models/chefDeLigne");

// ➔ CREATE ChefDeLigne
const createChefDeLigne = async (req, res) => {
  try {
    const chef = await ChefDeLigne.create(req.body);
    res.status(200).json({ message: "success", data: chef });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ➔ GET all ChefDeLigne
const getChefsDeLigne = async (req, res) => {
  try {
    const chefs = await ChefDeLigne.find();
    res.status(200).json({ message: "success", data: chefs });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ➔ UPDATE ChefDeLigne by matricule
const updateChefDeLigne = async (req, res) => {
  const { matricule } = req.params;

  try {
    const chef = await ChefDeLigne.findOneAndUpdate(
      { matricule },
      req.body,
      { new: true, runValidators: true }
    );

    if (!chef) {
      return res.status(404).json({ message: "Chef de ligne non trouvé" });
    }

    res.status(200).json({ message: "Chef de ligne mis à jour", data: chef });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ➔ DELETE ChefDeLigne by matricule
const deleteChefDeLigne = async (req, res) => {
  const { matricule } = req.params;

  try {
    const chef = await ChefDeLigne.findOneAndDelete({ matricule });

    if (!chef) {
      return res.status(404).json({ message: "Chef de ligne non trouvé" });
    }

    res.status(200).json({ message: "Chef de ligne supprimé", data: chef });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  createChefDeLigne,
  getChefsDeLigne,
  updateChefDeLigne,
  deleteChefDeLigne,
};
