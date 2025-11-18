import { Link } from "react-router-dom";
import { BookOpen } from "lucide-react";
import { motion } from "framer-motion";
import { useAuth } from "../contexte/AuthContexte.jsx"; // Import du contexte

export default function Navbar() {
  const { user } = useAuth(); // Récupérer l'utilisateur connecté

  const navigation = [
    { nom: "Accueil", lien: "/" },
    { nom: "À propos", lien: "/apropos" },
  ];

  // Ajouter les liens Connexion / Inscription uniquement si pas connecté
  if (!user) {
    navigation.push(
      { nom: "Connexion", lien: "/connexion" },
      { nom: "Inscription", lien: "/inscription" }
    );
  }

  return (
    <header className="w-full bg-indigo-600 text-white shadow-md fixed top-0 left-0 z-50">
      <div className="max-w-[1200px] mx-auto flex justify-between items-center px-6 py-4">
        <motion.div
          className="flex items-center gap-2 text-xl font-bold"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <BookOpen /> Gestion de Notes
        </motion.div>

        <nav className="flex gap-6">
          {navigation.map((item) => (
            <motion.div
              key={item.nom}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <Link
                to={item.lien}
                className="hover:text-yellow-300 transition-colors duration-300"
              >
                {item.nom}
              </Link>
            </motion.div>
          ))}

          {/* 🔹 Lien Tableau de bord si connecté */}
          {user && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Link
                to={user.status === "admin" ? "/dashboard-admin" : "/dashboard-prof"}
                className="hover:text-yellow-300 transition-colors duration-300 font-semibold"
              >
                Tableau de bord
              </Link>
            </motion.div>
          )}
        </nav>
      </div>
    </header>
  );
}
