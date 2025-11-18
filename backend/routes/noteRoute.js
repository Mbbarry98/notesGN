const express = require("express");
const router = express.Router();
const noteController = require("../controllers/noteController");
const { verifierToken } = require("../Middleware/authMiddleware");

// Créer une note (professeur connecté)
router.post("/", verifierToken , noteController.creerNote);

// Récupérer toutes les notes (réservé à l’admin)
router.get("/", verifierToken  , noteController.listerToutesLesNotes);

// Récupérer les notes de l'utilisateur connecté (professeur)
router.get("/mes-notes", verifierToken , noteController.listerMesNotes);

// Mettre à jour une note par PV et matière (si autorisé)
router.put("/:pv/:matiere", verifierToken , noteController.mettreAJourNote);

// Supprimer une note par PV et matière (si autorisé)
router.delete("/:pv/:matiere", verifierToken , noteController.supprimerNote);

module.exports = router;
