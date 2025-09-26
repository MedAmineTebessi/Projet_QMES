const mongoose = require("mongoose");

const chefDeLigneSchema = new mongoose.Schema({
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
  ligneProduction: {
    type: String,
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model("ChefDeLigne", chefDeLigneSchema);
