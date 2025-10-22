// 👤 Modèle utilisateur (User)
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  skinType: { type: String, default: "" },
  allergies: { type: [String], default: [] },
});

const User = mongoose.model("User", userSchema);
