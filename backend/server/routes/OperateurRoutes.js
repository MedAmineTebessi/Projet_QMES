const express = require("express");
const router = express.Router();

const {
  createOperateur,
  getOperateurs,
  updateOperateur,
  deleteOperateur,
} = require("../controllers/OperateurControllers");

// ➔ GET : Liste de tous les opérateurs
router.get("/Operateur", getOperateurs);

// ➔ POST : Créer un opérateur
router.post("/Operateur/CreateOperateur", createOperateur);

// ➔ PUT : Modifier un opérateur par matricule
router.put("/Operateur/edit/:matricule", updateOperateur);

// ➔ DELETE : Supprimer un opérateur par matricule
router.delete("/Operateur/delete/:matricule", deleteOperateur);

module.exports = router;
