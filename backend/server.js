const express = require ("express");
const mongoose = require  ("mongoose");
const dotenv = require ("dotenv");
const cookieParser = require("cookie-parser");
const cors = require ("cors");

// Import des routes

const utilisateurRoute = require('./routes/utilisateurRoute')
const noteRoutes = require("./routes/noteRoute");
// Configuration .env
dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(cookieParser());

// 🔐 CORS (autorise le frontend à communiquer avec le backend)
app.use(cors({
  origin: "http://localhost:5173", // Remplace par ton domaine frontend en prod
  credentials: true,
}));



// Routes
app.use("/api/utilisateurs", utilisateurRoute);
app.use("/api/notes", noteRoutes);

// Base de données
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log("✅ Connexion à MongoDB réussie");

  // Lancement du serveur
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`);
  });
})
.catch((err) => {
  console.error("❌ Erreur de connexion à MongoDB :", err);
});
