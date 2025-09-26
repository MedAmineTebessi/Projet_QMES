const Defaut = require("../models/defaut");

// ➔ CREATE Defaut
const createDefaut = async (req, res) => {
  try {
    const defaut = await Defaut.create(req.body);
    res.status(200).json({ message: "success", data: defaut });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ➔ GET all Defauts
const getDefauts = async (req, res) => {
  try {
    const defauts = await Defaut.find();
    res.status(200).json({ message: "success", data: defauts });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ➔ UPDATE Defaut by ID
const editDefaut = async (req, res) => {
  const { id } = req.params;

  try {
    const defaut = await Defaut.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!defaut) {
      return res.status(404).json({ message: "Défaut non trouvé" });
    }

    res.status(200).json({ message: "Défaut mis à jour", data: defaut });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ➔ DELETE Defaut by ID
const deleteDefaut = async (req, res) => {
  const { id } = req.params;

  try {
    const defaut = await Defaut.findByIdAndDelete(id);

    if (!defaut) {
      return res.status(404).json({ message: "Défaut non trouvé" });
    }

    res.status(200).json({ message: "Défaut supprimé", data: defaut });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { createDefaut, getDefauts, editDefaut, deleteDefaut };
