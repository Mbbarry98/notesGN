// models/Note.js
const mongoose = require("mongoose");

const NoteSchema = new mongoose.Schema({
  nom: {
    type: String,
    required: true,
  },
  prenom: {
    type: String,
    required: true,
  },
  matiere: {
    type: String,
    required: true,
  },
  pv: {
    type: String,
    required: true,
  },
  classe: {
    type: String,
    required: true,
  },
  ecole: {
    type: String,
    required: true,
  },
  note: {
    type: Number,
    required: true,
    min: 0,
    max: 20,
  },
  // 🔗 Référence vers l'utilisateur qui a attribué la note
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User", // modèle User (professeur ou admin)
    required: true,
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model("Note", NoteSchema);
