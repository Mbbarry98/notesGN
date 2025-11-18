import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import projetImage from "../assets/projet.png";
import Footer from "../components/Footer";

export default function Accueil() {
  return (
    <div>
    <main className="min-h-screen bg-gradient-to-br flex flex-col md:flex-row items-center justify-center px-4 md:px-8 lg:px-16 py-12 gap-8 md:gap-16">
      {/* Section introduction */}
      <motion.div
        className="flex flex-col max-w-lg lg:max-w-xl bg-white p-8 rounded-2xl shadow-xl"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-2xl md:text-2xl lg:text-2xl font-bold text-gray-800 mb-6">
          Bienvenue sur <span className="text-indigo-600">Gestion de Notes</span>
        </h1>
        
        <motion.p
          className="text-lg text-gray-600 mb-8 my-3 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          Une plateforme moderne et intuitive permettant aux enseignants de gérer
          efficacement les notes de leurs étudiants avec une interface simplifiée.
        </motion.p>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link 
              to="/inscription" 
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-300 flex justify-center items-center shadow-md"
            >
              S'inscrire
            </Link>
          </motion.div>
          
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link 
              to="/connexion" 
              className="border-2 border-indigo-600 text-indigo-600 hover:bg-indigo-50 font-medium py-3 px-6 rounded-lg transition-colors duration-300 flex justify-center items-center shadow-sm"
            >
              Se connecter
            </Link>
          </motion.div>
        </div>
        
        {/* Features list */}
        <motion.div 
          className="mt-10 grid grid-cols-1 gap-4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          <div className="flex items-center">
            <div className="bg-indigo-100 p-2 rounded-full mr-3">
              <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
            <span className="text-gray-700">Gestion simplifiée des étudiants</span>
          </div>
          
          <div className="flex items-center">
            <div className="bg-indigo-100 p-2 rounded-full mr-3">
              <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
            <span className="text-gray-700">Tableaux de bord intuitifs</span>
          </div>
          
          <div className="flex items-center">
            <div className="bg-indigo-100 p-2 rounded-full mr-3">
              <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
            <span className="text-gray-700">Export des données facilité</span>
          </div>
        </motion.div>
      </motion.div>

      {/* Illustration */}
      <motion.div
        className="flex justify-center items-center"
        initial={{ opacity: 0, x: 100 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 1 }}
        whileHover={{ scale: 1.05, rotate: 1 }}
      >
        <div className="relative">
          <div className="absolute -inset-4 bg-indigo-200 rounded-2xl rotate-3 opacity-50"></div>
          <img 
            src={projetImage} 
            alt="Illustration du projet" 
            className="relative z-10 max-w-xs md:max-w-md rounded-2xl shadow-lg" 
          />
        </div>
      </motion.div>
      

    </main>
    <Footer/>
    </div>
  );
}