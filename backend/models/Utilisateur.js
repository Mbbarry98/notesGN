const mongoose = require("mongoose");

const utilisateurSchema = new mongoose.Schema(
  {
    nom: {
      type: String,
      required: true,
      trim: true,
    },
    prenom: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    motdepasse: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      enum: ["utilisateur", "admin"],
      default: "utilisateur",
    },
  },
  {
    timestamps: true,
  }
);

const Utilisateur = mongoose.model("Utilisateur", utilisateurSchema);

module.exports = Utilisateur;
