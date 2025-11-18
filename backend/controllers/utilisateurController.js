const Utilisateur = require("../models/utilisateur");

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// 🔐 Inscription
exports.inscrireUtilisateur = async (req, res) => {
  try {
    const { nom, prenom, email, motdepasse, confirmPassword } = req.body;

    if (!nom || !prenom || !email || !motdepasse || !confirmPassword) {
      return res.status(400).json({ message: "Tous les champs sont requis." });
    }

    if (motdepasse !== confirmPassword) {
      return res.status(400).json({ message: "Les mots de passe ne correspondent pas." });
    }

    const emailExistant = await Utilisateur.findOne({ email });
    if (emailExistant) {
      return res.status(400).json({ message: "Email déjà utilisé." });
    }

    const hash = await bcrypt.hash(motdepasse, 10);

    const utilisateur = new Utilisateur({
      nom,
      prenom,
      email,
      motdepasse: hash,
    });

    await utilisateur.save();

    return res.status(201).json({ message: "Utilisateur inscrit avec succès." });
  } catch (error) {
    return res.status(500).json({ message: "Erreur serveur", error });
  }
};

// 🔐 Connexion
exports.connexionUtilisateur = async (req, res) => {
  try {
    const { email, motdepasse } = req.body;

    const utilisateur = await Utilisateur.findOne({ email });
    if (!utilisateur) {
      return res.status(400).json({ message: "Email ou mot de passe invalide." });
    }

    const isMatch = await bcrypt.compare(motdepasse, utilisateur.motdepasse);
    if (!isMatch) {
      return res.status(400).json({ message: "Email ou mot de passe invalide." });
    }

    const token = jwt.sign({ id: utilisateur._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    // Stocker le token dans un cookie HTTP-only (optionnel)
    res.cookie("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 24 * 60 * 60 * 1000, // 1 jour
    });

    res.status(200).json({ message: "Connexion réussie", token });
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: "Erreur serveur", error });
  }
};

// 🚪 Déconnexion
exports.deconnexionUtilisateur = (req, res) => {
  res.clearCookie("token");
  res.status(200).json({ message: "Déconnexion réussie" });
};

// 👤 /me : Obtenir les infos de l'utilisateur connecté
exports.getMonProfil = async (req, res) => {
  try {
    const utilisateur = await Utilisateur.findById(req.user.id).select("-motdepasse");
    if (!utilisateur) {
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }

    res.status(200).json(utilisateur);
  } catch (error) {
    console.log(error)
    res.status(500).json({ message: "Erreur serveur", error });
  }
};

// 📄 Récupérer tous les utilisateurs (admin)
exports.getUtilisateurs = async (req, res) => {
  try {
    const utilisateurs = await Utilisateur.find().select("-motdepasse");
    res.status(200).json(utilisateurs);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", error });
  }
};

// 🔎 Récupérer un utilisateur par ID
exports.getUtilisateurParId = async (req, res) => {
  try {
    const utilisateur = await Utilisateur.findById(req.params.id).select("-motdepasse");
    if (!utilisateur) {
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }
    res.status(200).json(utilisateur);
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", error });
  }
};

// ✏️ Modifier un utilisateur
exports.modifierUtilisateur = async (req, res) => {
  try {
    const { nom, prenom, email, motdepasse, status } = req.body;

    const utilisateur = await Utilisateur.findById(req.params.id);
    if (!utilisateur) {
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }

    if (motdepasse) {
      utilisateur.motdepasse = await bcrypt.hash(motdepasse, 10);
    }

    utilisateur.nom = nom || utilisateur.nom;
    utilisateur.prenom = prenom || utilisateur.prenom;
    utilisateur.email = email || utilisateur.email;
    utilisateur.status = status || utilisateur.status;

    await utilisateur.save();

    res.status(200).json({ message: "Utilisateur modifié avec succès" });
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur", error });
  }
};

// 🗑️ Supprimer un utilisateur
exports.supprimerUtilisateur = async (req, res) => {
  try {
    console.log('Voici le req:', req.params)
    const utilisateur = await Utilisateur.findById(req.params.id);
    if (!utilisateur) {
      return res.status(404).json({ message: "Utilisateur non trouvé" });
    }

    await Utilisateur.findByIdAndDelete(utilisateur._id)

    res.status(200).json({ message: "Utilisateur supprimé avec succès" });
  } catch (error) {
    console.log('Erreur: ', error)
    res.status(500).json({ message: "Erreur serveur", error });
  }
};
