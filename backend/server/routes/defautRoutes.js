const express = require("express");
const router = express.Router();

const {
  getDefauts,
  createDefaut,
  editDefaut,
  deleteDefaut,
} = require("../controllers/defautControllers");

// ➔ GET : Liste de tous les défauts
router.get("/Defaut", getDefauts);

// ➔ POST : Créer un défaut
router.post("/Defaut/CreateDefaut", createDefaut);

// ➔ PUT : Modifier un défaut par ID
router.put("/Defaut/edit/:id", editDefaut);

// ➔ DELETE : Supprimer un défaut par ID
router.delete("/Defaut/delete/:id", deleteDefaut);

module.exports = router;
