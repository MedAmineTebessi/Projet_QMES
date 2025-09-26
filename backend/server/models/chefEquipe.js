const mongoose = require("mongoose");

const chefEquipeSchema = new mongoose.Schema({
  matricule: {
    type: String,
    required: true,
    unique: true
  },
  nom: {
    type: String,
    required: true
  },
  prenom: {
    type: String,
    required: true
  },
  chefsLigne: {
    type: [String], // un tableau de chefs de ligne
    required: true
  }
}, {
  timestamps: true // ajoute createdAt et updatedAt automatiquement
});

module.exports = mongoose.model("chefEquipe", chefEquipeSchema);