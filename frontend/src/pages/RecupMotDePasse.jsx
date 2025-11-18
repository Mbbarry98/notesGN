import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import "./RecupMotDePasse.css";

export default function RecupMotDePasse() {
  return (
    <motion.section
      className="section-box"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8 }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "24px" }}>
        Récupération du mot de passe
      </h2>

      <form>
        <motion.input
          type="text"
          placeholder="Email ou numéro de téléphone"
          whileFocus={{ scale: 1.02, borderColor: "#4f46e5" }}
        />
        <motion.button
          type="submit"
          className="button-primary"
          whileHover={{ scale: 1.05 }}
        >
          Envoyer le lien de réinitialisation
        </motion.button>
      </form>

      <p style={{ marginTop: "16px", textAlign: "center" }}>
        <Link to="/connexion" style={{ color: "#4f46e5", fontWeight: "500" }}>
          Retour à la connexion
        </Link>
      </p>
    </motion.section>
  );
}
