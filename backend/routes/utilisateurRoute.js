const express = require("express");
const {
  inscrireUtilisateur,
  connexionUtilisateur,
  deconnexionUtilisateur,
  getMonProfil,
  getUtilisateurs,
  getUtilisateurParId,
  modifierUtilisateur,
  supprimerUtilisateur
} = require("../controllers/utilisateurController");
const { verifierToken } = require("../Middleware/authMiddleware");

const router = express.Router();

// 🔐 Auth
router.post("/inscription", inscrireUtilisateur);         // POST /api/utilisateurs/inscription
router.post("/connexion", connexionUtilisateur);          // POST /api/utilisateurs/connexion
router.post("/deconnexion", deconnexionUtilisateur);      // POST /api/utilisateurs/deconnexion

// 👤 Profil utilisateur connecté
router.get("/me", verifierToken, getMonProfil);           // GET /api/utilisateurs/me

// 📄 CRUD utilisateurs
router.get("/", verifierToken, getUtilisateurs);          // GET /api/utilisateurs/
router.get("/:id", verifierToken, getUtilisateurParId);   // GET /api/utilisateurs/:id
router.put("/:id", verifierToken, modifierUtilisateur);   // PUT /api/utilisateurs/:id
router.delete("/:id", verifierToken, supprimerUtilisateur); // DELETE /api/utilisateurs/:id

module.exports = router;
