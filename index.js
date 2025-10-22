import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// ✅ Connexion MongoDB
mongoose.connect('mongodb+srv://idomarzahira_db_user:Zahira1996@cluster0.3c7pqaj.mongodb.net/recettes_db?retryWrites=true&w=majority')
  .then(() => console.log('✅ Connecté à MongoDB Atlas'))
  .catch(err => console.error('❌ Erreur MongoDB :', err));


// ===============================
// 🔹 Modèle Recette
// ===============================
const recetteSchema = new mongoose.Schema({
  titre: String,
  description: String,
  imageUrl: String,
  ingredients: [String],
  etapes: [String],
  skinType: { type: String, default: "All" }
});
const Recette = mongoose.model('Recette', recetteSchema);


// ===============================
// 🔹 Modèle User
// ===============================
const userSchema = new mongoose.Schema({
  nom: String,
  email: String,
  skinType: String,
  allergies: [String],
});
const User = mongoose.model('User', userSchema);


// ===============================
// 🔹 Routes
// ===============================

// Route de test
app.get('/', (req, res) => res.send('API Node.js + MongoDB prête 🚀'));

// ✅ Liste des recettes
app.get('/api/recettes', async (req, res) => {
  try {
    const recettes = await Recette.find();
    res.json(recettes);
  } catch (error) {
    console.error("Erreur de récupération des recettes :", error);
    res.status(500).json({ message: "Erreur serveur" });
  }
});

// ✅ Mettre à jour les préférences d’un utilisateur
app.put("/api/users/:id/preferences", async (req, res) => {
  try {
    const { id } = req.params;
    const { skinType, allergies } = req.body;

    const user = await User.findByIdAndUpdate(
      id,
      { skinType, allergies },
      { new: true, runValidators: true, upsert: true } // crée s’il n’existe pas
    );

    res.json({ message: "Préférences mises à jour ✅", user });
  } catch (error) {
    console.error("❌ Erreur mise à jour préférences :", error);
    res.status(500).json({ message: "Erreur serveur" });
  }
});


// ===============================
// 🔹 Lancement du serveur
// ===============================
app.listen(PORT, () => console.log(`🚀 Serveur en ligne sur http://localhost:${PORT}`));
