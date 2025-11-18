const Note = require("../models/Note");

// Créer une nouvelle note
exports.creerNote = async (req, res) => {
  try {
    const nouvelleNote = new Note({
      ...req.body,
      user: req.user._id, // L'utilisateur connecté
    });

    const noteEnregistree = await nouvelleNote.save();
    res.status(201).json(noteEnregistree);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Obtenir toutes les notes (optionnel : admin uniquement)
exports.listerToutesLesNotes = async (req, res) => {
  try {
    const notes = await Note.find().populate("user", "nom prenom email role");
    res.json(notes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Obtenir les notes de l'utilisateur connecté (professeur)
exports.listerMesNotes = async (req, res) => {
  try {
    console.log('Requeter reçu:', req.user)
    const notes = await Note.find({ user: req.user._id });
    res.json(notes);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Modifier une note par PV + matière (si elle appartient à l'utilisateur)
exports.mettreAJourNote = async (req, res) => {
  const { pv, matiere } = req.params;

  try {
    const note = await Note.findOne({ pv, matiere });

    if (!note) {
      return res.status(404).json({ message: "Note non trouvée." });
    }

    // Vérification : seul le créateur (ou un admin) peut modifier
    if (note.user.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({ message: "Non autorisé à modifier cette note." });
    }

    Object.assign(note, req.body);
    const noteMiseAJour = await note.save();

    res.json(noteMiseAJour);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

exports.supprimerNote = async (req, res) => {
  const { pv, matiere } = req.params;

  try {
    const note = await Note.findOne({ pv, matiere });

    if (!note) {
      return res.status(404).json({ message: "Note non trouvée." });
    }

    // Vérification : seul le créateur (ou un admin) peut supprimer
    if (note.user.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({ message: "Non autorisé à supprimer cette note." });
    }

    // Bonne pratique moderne
    await Note.deleteOne({ _id: note._id });

    res.json({ message: "Note supprimée avec succès." });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

