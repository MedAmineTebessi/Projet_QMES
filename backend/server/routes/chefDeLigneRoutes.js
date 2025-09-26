const express = require("express");
const router = express.Router();

const {
  createChefDeLigne,
  getChefsDeLigne,
  updateChefDeLigne,
  deleteChefDeLigne,
} = require("../controllers/chefDeLigneControllers");

// ➔ GET : Liste de tous les chefs de ligne
router.get("/ChefDeLigne", getChefsDeLigne);

// ➔ POST : Créer un chef de ligne
router.post("/ChefDeLigne/CreateChefDeLigne", createChefDeLigne);

// ➔ PUT : Modifier un chef de ligne par matricule
router.put("/ChefDeLigne/edit/:matricule", updateChefDeLigne);

// ➔ DELETE : Supprimer un chef de ligne par matricule
router.delete("/ChefDeLigne/delete/:matricule", deleteChefDeLigne);

module.exports = router;
