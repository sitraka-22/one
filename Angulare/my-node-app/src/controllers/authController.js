import db from "../config/db.js";
import bcrypt from "bcrypt";

export const login = (req, res) => {
  const { email, password } = req.body;

  db.query("SELECT * FROM users WHERE email = ?", [email], (err, results) => {
    if (err) return res.status(500).json({ message: "Erreur serveur." });
    if (results.length === 0) return res.status(404).json({ message: "Utilisateur non trouvé." });

    const user = results[0];
    bcrypt.compare(password, user.password, (err, isMatch) => {
      if (err) return res.status(500).json({ message: "Erreur de comparaison." });
      if (!isMatch) return res.status(401).json({ message: "Mot de passe incorrect." });

      res.json({ message: "Connexion réussie.", user });
    });
  });
};
