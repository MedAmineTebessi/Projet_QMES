const ChefEquipe = require("../models/chefEquipe");

// ➔ CREATE ChefEquipe
const createChefEquipe = async (req, res) => {
  try {
    const chefEquipe = await ChefEquipe.create(req.body);
    res.status(200).json({ message: "success", data: chefEquipe });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ➔ GET all ChefEquipe
const getChefsEquipe = async (req, res) => {
  try {
    const chefs = await ChefEquipe.find();
    res.status(200).json({ message: "success", data: chefs });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ➔ UPDATE ChefEquipe by matricule (add or replace chefsLigne array)
const updateChefEquipe = async (req, res) => {
  const { matricule } = req.params;

  try {
    const chefEquipe = await ChefEquipe.findOneAndUpdate(
      { matricule },
      req.body,
      { new: true, runValidators: true }
    );

    if (!chefEquipe) {
      return res.status(404).json({ message: "Chef d'équipe non trouvé" });
    }

    res.status(200).json({ message: "Chef d'équipe mis à jour", data: chefEquipe });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ➔ DELETE ChefEquipe by matricule
const deleteChefEquipe = async (req, res) => {
  const { matricule } = req.params;

  try {
    const chefEquipe = await ChefEquipe.findOneAndDelete({ matricule });

    if (!chefEquipe) {
      return res.status(404).json({ message: "Chef d'équipe non trouvé" });
    }

    res.status(200).json({ message: "Chef d'équipe supprimé", data: chefEquipe });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { createChefEquipe, getChefsEquipe, updateChefEquipe, deleteChefEquipe };
