import { Facebook, Linkedin, Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-indigo-600 text-white">
      {/* Contenu principal */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Section À propos */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-white">Gestion de Notes</h3>
            <p className="text-gray-300 leading-relaxed">
              Plateforme intuitive pour la gestion des notes et le suivi des étudiants,
              conçue pour les enseignants modernes.
            </p>
          </div>

         {/* Liens rapides */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-white">Liens rapides</h3>
            <div className="space-y-2">
              <a href="/" className="block text-gray-300 hover:text-indigo-400 transition-colors duration-200">
                Accueil
              </a>
              <a href="/apropos" className="block text-gray-300 hover:text-indigo-400 transition-colors duration-200">
                À propos
              </a>
              <a href="/connexion" className="block text-gray-300 hover:text-indigo-400 transition-colors duration-200">
                Connexion
              </a>
              <a href="/inscription" className="block text-gray-300 hover:text-indigo-400 transition-colors duration-200">
                Inscription
              </a>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-white">Contact</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 text-gray-300">
                <Mail size={18} className="text-indigo-400 flex-shrink-0" />
                <span>support@gestiondenotes.com</span>
              </div>
              <div className="flex items-center space-x-3 text-gray-300">
                <Phone size={18} className="text-indigo-400 flex-shrink-0" />
                <span>+212 6 12 34 56 78</span>
              </div>
            </div>
          </div>

          {/* Réseaux sociaux */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-white">Suivez-nous</h3>
            <div className="flex space-x-4">
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg hover:bg-indigo-600 transition-colors duration-200 group"
              >
                <Facebook size={20} className="text-white group-hover:scale-110 transition-transform duration-200" />
              </a>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg hover:bg-indigo-600 transition-colors duration-200 group"
              >
                <Linkedin size={20} className="text-white group-hover:scale-110 transition-transform duration-200" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-gray-400 text-sm">
            © {new Date().getFullYear()} Gestion de Notes — Tous droits réservés
          </div>
        </div>
      </div>
    </footer>
  );
}