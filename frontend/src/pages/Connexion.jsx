import { motion } from "framer-motion";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useState } from "react";
import { connexion } from "../services/utilisateurService"; // Ajustez le chemin selon votre structure
import { useAuth } from "../contexte/AuthContexte.jsx";


export default function Connexion() {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const { login, user } = useAuth();


  // Récupérer le message de redirection s'il existe
  const message = location.state?.message;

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

  try {
    const profil = await login({ email: formData.email, motdepasse: formData.password });

    if (profil.status === "admin") {
      navigate("/dashboard-admin", { state: { message: "Connexion réussie !" } });
    } else {
      navigate("/dashboard-prof", { state: { message: "Connexion réussie !" } });
    }
  } catch (error) {
    if (error.response?.data?.message) {
      setError(error.response.data.message);
    } else {
      setError("Une erreur s'est produite lors de la connexion.");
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
            Connexion
          </motion.h2>
          <p className="mt-2 text-sm text-gray-600">
            Accédez à votre compte
          </p>
        </div>
        
        {message && (
          <motion.div 
            className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {message}
          </motion.div>
        )}
        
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

          <motion.button
            type="submit"
            className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors shadow-md disabled:opacity-50"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={loading}
          >
            {loading ? "Connexion en cours..." : "Se connecter"}
          </motion.button>
        </form>

        <div className="text-center">
          <p className="text-sm text-gray-600">
            Pas encore de compte ?{" "}
            <Link 
              to="/inscription" 
              className="font-medium text-indigo-600 hover:text-indigo-500 transition-colors"
            >
              S'inscrire
            </Link>
          </p>
          
          <p className="mt-2 text-sm text-gray-600">
            <Link 
              to="/recuperation" 
              className="font-medium text-indigo-600 hover:text-indigo-500 transition-colors"
            >
              Mot de passe oublié ?
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}