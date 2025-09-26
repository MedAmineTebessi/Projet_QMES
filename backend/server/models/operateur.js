const mongoose = require("mongoose");

const OperateurSchema = new mongoose.Schema(
    {
        nom : {
            type: String,
            required: true,
        },
        prenom: {
            type: String,
            required: true,
        },
        matricule: {
            type: String,
            required: true,
            unique: true
        },
    },
    {
        timestamps: true // ajoute createdAt et updatedAt automatiquement
    })

    module.exports = mongoose.model("operateur", OperateurSchema);
    