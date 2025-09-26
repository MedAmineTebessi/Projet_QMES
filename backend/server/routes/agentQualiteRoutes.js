const express = require("express");
const router = express.Router();

const {
  getAgentsQualite,
  createAgentQualite,
  editChefEquipe,
  editnumEquipe,
  deleteAgentQualite,
} = require("../controllers/agentQualiteControllers");

// ➔ GET : Liste de tous les agents qualité
router.get("/AgentsQualite", getAgentsQualite);

// ➔ POST : Créer un agent qualité
router.post("/AgentsQualite/CreateAgentQualite", createAgentQualite);

// ➔ PUT : Modifier le chef d'équipe par matricule
router.put("/AgentsQualite/editChef/:matricule", editChefEquipe);

// ➔ PUT : Modifier le numéro d'équipe par matricule
router.put("/AgentsQualite/editNum/:matricule", editnumEquipe);

// ➔ DELETE : Supprimer un agent qualité par matricule
router.delete("/AgentsQualite/delete/:matricule", deleteAgentQualite);

module.exports = router;
