import mysql from "mysql2";

const db = mysql.createConnection({
  host: "localhost",
  user: "sitraka",
  password: "MotDePasse123!",
  database: "angular_auth"
});

db.connect(err => {
  if (err) console.error("Erreur connexion MySQL:", err);
  else console.log("✅ Connecté à MySQL !");
});

export default db;
