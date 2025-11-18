require('dotenv').config()
const Utilisateur = require("../models/utilisateur");
const mongoose = require('mongoose');
const bcrypt = require('bcrypt')

// Fonction pour créer l'admin
async function creationAdmin() {
  try {
    // Connexion à la base de données
    await mongoose.connect('mongodb://0.0.0.0:27017/gestion-note');
    console.log(' Connecté à la base de données');

    // Vérifier si un admin existe déjà
    const existingAdmin = await Utilisateur.findOne({ status: 'admin' });
    if (existingAdmin) {
      console.log(' Un administrateur existe déjà:', existingAdmin.email);
      return;
    }

    // Données de l'administrateur
    const adminData = {
      nom: 'Barry',
      prenom: 'Bailo',
      email: 'admin@gestion.com',
      motdepasse: '2025', // Mot de passe par défaut - à changer!
      status: 'admin'
    };

    // Hacher le mot de passe
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(adminData.motdepasse, saltRounds);

    // Créer l'administrateur
    const admin = new Utilisateur({
      ...adminData,
      motdepasse: hashedPassword
    });

    await admin.save();
    console.log('Administrateur créé avec succès!');
    console.log('Email:', adminData.email);
    console.log('Mot de passe:', adminData.motdepasse);
    console.log('IMPORTANT: Changez le mot de passe après la première connexion!');

  } catch (error) {
    console.error('Erreur lors de la création de l\'administrateur:', error.message);
  } finally {
    // Fermer la connexion
    await mongoose.connection.close();
    console.log('Déconnecté de la base de données');
  }
}

// Exécuter le script
creationAdmin();