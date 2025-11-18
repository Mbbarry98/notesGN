import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { inscription } from "../services/utilisateurService"; // Ajustez le chemin selon votre structure

export default function Inscription() {
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    email: "",
    password: "",
    confirmPassword: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Effacer les erreurs quand l'utilisateur modifie le formulaire
    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Validation frontend supplémentaire
    if (formData.password !== formData.confirmPassword) {
      setError("Les mots de passe ne correspondent pas.");
      setLoading(false);
      return;
    }

    try {
      // Préparer les données pour l'API
      const dataToSend = {
        nom: formData.nom,
        prenom: formData.prenom,
        email: formData.email,
        motdepasse: formData.password,
        confirmPassword: formData.confirmPassword
      };

      // Appeler le service d'inscription
      const response = await inscription(dataToSend);
      
      // Rediriger vers la page de connexion après inscription réussie
      navigate("/connexion", { 
        state: { message: "Inscription réussie! Vous pouvez maintenant vous connecter." } 
      });
    } catch (error) {
      // Gérer les erreurs de l'API
      if (error.response && error.response.data && error.response.data.message) {
        setError(error.response.data.message);
      } else {
        setError("Une erreur s'est produite lors de l'inscription.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 to-purple-50 py-12 px-4 sm:px-6 lg:px-8">
      <motion.div
        className="max-w-md w-full space-y-8 bg-white p-10 rounded-2xl shadow-xl border border-indigo-100"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div className="text-center">
          <motion.h2 
            className="text-3xl font-bold text-gray-900"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            Créer un compte
          </motion.h2>
          <p className="mt-2 text-sm text-gray-600">
            Rejoignez-nous dès aujourd'hui
          </p>
        </div>
        
        {error && (
          <motion.div 
            className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {error}
          </motion.div>
        )}
        
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="nom" className="sr-only">Nom</label>
              <motion.input
                id="nom"
                name="nom"
                type="text"
                required
                className="relative block w-full px-4 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:outline-none transition-colors"
                placeholder="Nom"
                whileFocus={{ scale: 1.02 }}
                value={formData.nom}
                onChange={handleChange}
                disabled={loading}
              />
            </div>
            
            <div>
              <label htmlFor="prenom" className="sr-only">Prénom</label>
              <motion.input
                id="prenom"
                name="prenom"
                type="text"
                required
                className="relative block w-full px-4 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:outline-none transition-colors"
                placeholder="Prénom"
                whileFocus={{ scale: 1.02 }}
                value={formData.prenom}
                onChange={handleChange}
                disabled={loading}
              />
            </div>
          </div>
          
          <div>
            <label htmlFor="email" className="sr-only">Email</label>
            <motion.input
              id="email"
              name="email"
              type="email"
              required
              className="relative block w-full px-4 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:outline-none transition-colors"
              placeholder="Adresse email"
              whileFocus={{ scale: 1.02 }}
              value={formData.email}
              onChange={handleChange}
              disabled={loading}
            />
          </div>
          
          <div>
            <label htmlFor="password" className="sr-only">Mot de passe</label>
            <motion.input
              id="password"
              name="password"
              type="password"
              required
              className="relative block w-full px-4 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:outline-none transition-colors"
              placeholder="Mot de passe"
              whileFocus={{ scale: 1.02 }}
              value={formData.password}
              onChange={handleChange}
              disabled={loading}
            />
          </div>
          
          <div>
            <label htmlFor="confirmPassword" className="sr-only">Confirmer le mot de passe</label>
            <motion.input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              required
              className="relative block w-full px-4 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 focus:outline-none transition-colors"
              placeholder="Confirmer le mot de passe"
              whileFocus={{ scale: 1.02 }}
              value={formData.confirmPassword}
              onChange={handleChange}
              disabled={loading}
            />
          </div>

          <motion.button
            type="submit"
            className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors shadow-md disabled:opacity-50"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={loading}
          >
            {loading ? "Inscription en cours..." : "S'inscrire"}
          </motion.button>
        </form>

        <div className="text-center">
          <p className="text-sm text-gray-600">
            Déjà inscrit ?{" "}
            <Link 
              to="/connexion" 
              className="font-medium text-indigo-600 hover:text-indigo-500 transition-colors"
            >
              Se connecter
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}