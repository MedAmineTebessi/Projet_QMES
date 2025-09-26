const mongoose = require("mongoose");

const AgentQualiteSchema = new mongoose.Schema(
  {
    matricule: {
      type: String,
      required: true,
      unique: true, // Si chaque matricule est unique
      trim: true,
    },
    nom :{
      type: String,
      required: true,
      trim: true,
    },
    prenom: {
      type: String,
      required: true,
      trim: true,
    },
    chefEquipe: {
      type: String,
      required: true,
      trim: true,
    },
    numEquipe: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true, // Pour createdAt et updatedAt automatiques
  }
);

module.exports = mongoose.model("AgentQualite", AgentQualiteSchema);
