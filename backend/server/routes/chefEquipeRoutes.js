const express = require("express");
const router = express.Router();

const {
  createChefEquipe,
  getChefsEquipe,
  updateChefEquipe,
  deleteChefEquipe,
} = require("../controllers/chefEquipeControllers");

// ➔ GET : Liste de tous les chefs d'équipe
router.get("/ChefEquipe", getChefsEquipe);

// ➔ POST : Créer un chef d'équipe
router.post("/ChefEquipe/CreateChefEquipe", createChefEquipe);

// ➔ PUT : Modifier un chef d'équipe par matricule
router.put("/ChefEquipe/edit/:matricule", updateChefEquipe);

// ➔ DELETE : Supprimer un chef d'équipe par matricule
router.delete("/ChefEquipe/delete/:matricule", deleteChefEquipe);

module.exports = router;
