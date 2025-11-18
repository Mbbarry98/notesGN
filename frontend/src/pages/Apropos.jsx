import { motion } from "framer-motion";
import { useState } from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faChartLine,
  faBell,
  faMobileAlt,
  faShieldAlt,
  faUsers,
  faSmile,
  faSchool,
  faClock
} from '@fortawesome/free-solid-svg-icons';
import Footer from "../components/Footer";

// Composant pour les éléments de fonctionnalité
const FeatureItem = ({ icon, title, description, delay }) => (
  <motion.div
    className="bg-white p-6 rounded-xl shadow-lg flex flex-col items-center text-center transition-all duration-300 hover:shadow-xl"
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.5 }}
    transition={{ duration: 0.6, delay }}
    whileHover={{ y: -5, transition: { duration: 0.2 } }}
  >
    <div className="text-blue-500 text-4xl mb-4">
      <FontAwesomeIcon icon={icon} />
    </div>
    <h3 className="text-xl font-semibold text-gray-800 mb-2">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </motion.div>
);

// Composant pour les statistiques
const StatItem = ({ value, label, delay }) => (
  <motion.div
    className="text-center"
    initial={{ opacity: 0, scale: 0.8 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true, amount: 0.5 }}
    transition={{ duration: 0.5, delay }}
  >
    <span className="block text-4xl font-bold text-white">{value}</span>
    <span className="block text-lg text-blue-100 mt-2">{label}</span>
  </motion.div>
);

export default function Apropos() {
  const [activeTab, setActiveTab] = useState("mission");

  const features = [
    {
      icon: faChartLine,
      title: "Suivi en temps réel",
      description: "Visualisez l'évolution des notes tout au long du semestre."
    },
    {
      icon: faBell,
      title: "Notifications intelligentes",
      description: "Soyez alerté des nouvelles notes et des échéances importantes."
    },
    {
      icon: faMobileAlt,
      title: "Design responsive",
      description: "Accédez à la plateforme depuis n'importe quel appareil."
    },
    {
      icon: faShieldAlt,
      title: "Sécurité des données",
      description: "Vos informations académiques sont cryptées et protégées."
    }
  ];

  return (
    <motion.section
      className="min-h-screen bg-gradient-to-br py-12 px-4 sm:px-6 lg:px-8"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-6xl mx-auto">
        {/* En-tête avec titre animé */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7 }}
        >
          <h1 className="text-4xl font-bold text-gray-800 mb-4">À Propos de Notre Plateforme</h1>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-4 rounded-full"></div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Découvrez comment notre solution transforme la gestion académique
          </p>
        </motion.div>

        {/* Introduction */}
        <motion.div
          className="bg-white p-8 rounded-2xl shadow-lg mb-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <p className="text-lg text-gray-700 leading-relaxed">
            Le projet <strong className="text-blue-600">Gestion de Notes</strong> révolutionne le suivi académique
            en offrant aux étudiants et professeurs une interface intuitive et
            responsive. Cette plateforme innovante permet de gérer efficacement les notes,
            consulter les résultats en temps réel, et suivre le progrès académique
            dans un environnement sécurisé et optimisé.
          </p>
        </motion.div>

        {/* Onglets interactifs */}
        <motion.div
          className="bg-white rounded-2xl shadow-lg overflow-hidden mb-12"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <div className="flex flex-col sm:flex-row border-b border-gray-200">
            <button
              className={`flex-1 py-4 px-6 font-medium ${activeTab === "mission" ? "text-blue-600 border-b-2 border-blue-500" : "text-gray-500 hover:text-gray-700"}`}
              onClick={() => setActiveTab("mission")}
            >
              Notre Mission
            </button>
            <button
              className={`flex-1 py-4 px-6 font-medium ${activeTab === "vision" ? "text-blue-600 border-b-2 border-blue-500" : "text-gray-500 hover:text-gray-700"}`}
              onClick={() => setActiveTab("vision")}
            >
              Notre Vision
            </button>
            <button
              className={`flex-1 py-4 px-6 font-medium ${activeTab === "values" ? "text-blue-600 border-b-2 border-blue-500" : "text-gray-500 hover:text-gray-700"}`}
              onClick={() => setActiveTab("values")}
            >
              Nos Valeurs
            </button>
          </div>

          <div className="p-8">
            {activeTab === "mission" && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
                className="text-gray-700 text-lg"
              >
                <p>Notre mission est de simplifier la gestion académique grâce à une technologie accessible, fiable et intuitive, permettant aux établissements éducatifs de se concentrer sur l'essentiel : l'enseignement et l'apprentissage.</p>
              </motion.div>
            )}
            {activeTab === "vision" && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
                className="text-gray-700 text-lg"
              >
                <p>Nous envisageons un écosystème éducatif où la technologie sert de catalyseur à la réussite académique, en éliminant les barrières administratives et en favorisant la transparence.</p>
              </motion.div>
            )}
            {activeTab === "values" && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4 }}
                className="text-gray-700 text-lg"
              >
                <p>Innovation, accessibilité et sécurité sont les piliers de notre approche. Nous nous engageons à fournir une solution qui respecte la confidentialité des données tout en offrant une expérience utilisateur exceptionnelle.</p>
              </motion.div>
            )}
          </div>
        </motion.div>

      </div>
        <Footer />
    </motion.section>
  );
}