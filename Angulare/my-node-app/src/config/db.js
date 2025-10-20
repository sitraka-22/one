import mysql from "mysql2";

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "angular_auth"
});

db.connect(err => {
  if (err) console.error("Erreur connexion MySQL:", err);
  else console.log("✅ Connecté à MySQL !");
});

export default db;
