const mongoose = require("mongoose");

const defautSchema = new mongoose.Schema(
  {
    nomDefaut: {
      type: String,
      required: true,
    },
    posteCreation: {
      type: String,
      required: true,
    },
    matriculeOperateurCreation: {
      type: String,
      required: true,
    },
    typededefaut: {
      type: String,
      required: true,
      enum: ["scrap", "retouche"], // 👈 seulement ces deux valeurs autorisées
    },
    DateDetectionDefaut: {
      type: Date,
      required: true,
    },
    posteDetection: {
      type: String,
      required: true,
    },
    matriculeOperateurDetection: {
      type: String,
      required: true,
    },
    equipeDetection: {
      type: Number,
      required: true,
    },
    nombredeDefaut: {
      type: Number,
      required: true,
    },
    quantitéproduite: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Defaut", defautSchema);
