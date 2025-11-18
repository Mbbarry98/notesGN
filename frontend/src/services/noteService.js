import axios from "axios";

axios.defaults.withCredentials = true;

const API_URL = "http://localhost:5000/api/notes"; // À adapter selon ton backend

// Ajouter une note
export const ajouterNote = async (noteData) => {
  try {
    const response = await axios.post(`${API_URL}/`, noteData);
    return {
      success: true,
      message: "Note ajoutée avec succès.",
      data: response.data,
    };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || "Erreur lors de l'ajout de la note.",
    };
  }
};

// Lister toutes les notes (admin uniquement)
export const listerToutesLesNotes = async () => {
  try {
    const response = await axios.get(`${API_URL}/`);
    return {
      success: true,
      message: "Liste des notes récupérée.",
      data: response.data,
    };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || "Erreur lors de la récupération des notes.",
    };
  }
};

// Lister les notes du professeur connecté
export const listerMesNotes = async () => {
  try {
    const response = await axios.get(`${API_URL}/mes-notes`);
    return {
      success: true,
      message: "Vos notes ont été récupérées.",
      data: response.data,
    };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || "Erreur lors de la récupération de vos notes.",
    };
  }
};

// Mettre à jour une note (identifiée par PV et matière)
export const mettreAJourNote = async (pv, matiere, updatedData) => {
  try {
    const response = await axios.put(`${API_URL}/${pv}/${matiere}`, updatedData);
    return {
      success: true,
      message: "Note mise à jour avec succès.",
      data: response.data,
    };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || "Erreur lors de la mise à jour de la note.",
    };
  }
};

// Supprimer une note
export const supprimerNote = async (pv, matiere) => {
  try {
    await axios.delete(`${API_URL}/${pv}/${matiere}`);
    return {
      success: true,
      message: "Note supprimée avec succès.",
    };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || "Erreur lors de la suppression de la note.",
    };
  }
};
