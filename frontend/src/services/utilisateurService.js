import axios from "axios";

// ⚙️ Configure axios pour envoyer les cookies automatiquement
axios.defaults.withCredentials = true;

const API_URL = import.meta.env.VITE_API_URL + '/utilisateurs'

// Inscription
export const inscription = async (data) => {
  const response = await axios.post(`${API_URL}/inscription`, data);
  return response.data;
};

// Connexion
export const connexion = async (data) => {
  const response = await axios.post(`${API_URL}/connexion`, data);
  return response.data;
};

// Déconnexion
export const deconnexion = async () => {
  const response = await axios.post(`${API_URL}/deconnexion`);
  return response.data;
};

// 👤 Récupérer le profil de l'utilisateur connecté
export const getProfil = async () => {
  const response = await axios.get(`${API_URL}/me`);
  return response.data;
};

// 📄 Liste tous les utilisateurs (admin uniquement)
export const getUtilisateurs = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

// 🔎 Obtenir un utilisateur par ID
export const getUtilisateurParId = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
};

// ✏️ Modifier un utilisateur
export const modifierUtilisateur = async (id, data) => {
  const response = await axios.put(`${API_URL}/${id}`, data);
  return response.data;
};

// 🗑️ Supprimer un utilisateur
export const supprimerUtilisateur = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
};
