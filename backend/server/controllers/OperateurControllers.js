const Operateur = require("../models/operateur");

// ➔ CREATE Operateur
exports.createOperateur = async (req, res) => {
  try {
    const operateur = await Operateur.create(req.body);
    res.status(201).json({ message: "Opérateur créé avec succès", data: operateur });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ➔ GET all Operateurs
exports.getOperateurs = async (req, res) => {
  try {
    const operateurs = await Operateur.find();
    res.status(200).json({ message: "success", data: operateurs });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ➔ UPDATE Operateur by matricule
exports.updateOperateur = async (req, res) => {
  const { matricule } = req.params;

  try {
    const operateur = await Operateur.findOneAndUpdate(
      { matricule },
      req.body,
      { new: true, runValidators: true }
    );

    if (!operateur) {
      return res.status(404).json({ message: "Opérateur non trouvé" });
    }

    res.status(200).json({ message: "Opérateur mis à jour", data: operateur });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// ➔ DELETE Operateur by matricule
exports.deleteOperateur = async (req, res) => {
  const { matricule } = req.params;

  try {
    const operateur = await Operateur.findOneAndDelete({ matricule });

    if (!operateur) {
      return res.status(404).json({ message: "Opérateur non trouvé" });
    }

    res.status(200).json({ message: "Opérateur supprimé", data: operateur });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
