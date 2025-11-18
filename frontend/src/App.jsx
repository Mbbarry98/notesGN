import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Accueil from "./pages/Accueil.jsx";
import Apropos from "./pages/Apropos.jsx";
import Connexion from "./pages/Connexion.jsx";
import Inscription from "./pages/Inscription.jsx";
import RecupMotDePasse from "./pages/RecupMotDePasse.jsx";
import DashboardAdmin from "./pages/DashboardAdmin.jsx";
import DashboardProf from "./pages/DashboardProf.jsx";
import HomePage from "./pages/Accueil2.jsx";

import { AuthProvider } from "./contexte/AuthContexte.jsx";
import Protect from "./components/Protect.jsx";

import "./App.css";

export default function App() {
  const location = useLocation();

  return (
    <AuthProvider>
      <Navbar />

      {/* <AnimatePresence exitBeforeEnter> */}
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Accueil />
            </motion.div>
          }
        />
        <Route
          path="/apropos"
          element={
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Apropos />
            </motion.div>
          }
        />
        <Route
          path="/connexion"
          element={
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Connexion />
            </motion.div>
          }
        />
        <Route
          path="/accueil2"
          element={
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <HomePage />
            </motion.div>
          }
        />
        <Route
          path="/inscription"
          element={
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Inscription />
            </motion.div>
          }
        />
        <Route
          path="/dashboard-admin"
          element={
            <Protect role="admin">
              <DashboardAdmin />
            </Protect>
          }
        />

        <Route
          path="/dashboard-prof"
          element={
            <Protect role="utilisateur">
              <DashboardProf />
            </Protect>
          }
        />

        <Route
          path="/recuperation"
          element={
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <RecupMotDePasse />
            </motion.div>
          }
        />
        <Route
          path="/dashboard-admin"
          element={
            <Protect>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <DashboardAdmin />
              </motion.div>
            </Protect>
          }
        />
      </Routes>
      {/* </AnimatePresence> */}

      
    </AuthProvider>
  );
}
