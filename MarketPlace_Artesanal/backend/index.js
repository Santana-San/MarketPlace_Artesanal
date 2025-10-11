import express from "express";
import cors from "cors";
import pkg from "pg";
import dotenv from "dotenv";

dotenv.config(); // Carga las variables del archivo .env
const { Pool } = pkg;

const app = express();
app.use(cors());
app.use(express.json());

// 🗄️ Conexión a PostgreSQL (Railway)
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

// ✅ Ruta de prueba
app.get("/", (req, res) => {
  res.send("Servidor del Marketplace artesanal funcionando 🚀");
});

// 📦 Ejemplo: obtener productos desde la tabla 'productos'
app.get("/productos", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM productos");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al obtener productos" });
  }
});

//  Ejemplo: agregar un producto
app.post("/productos", async (req, res) => {
  const { nombre, precio, descripcion } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO productos (nombre, precio, descripcion) VALUES ($1, $2, $3) RETURNING *",
      [nombre, precio, descripcion]
    );
    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Error al agregar producto" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(` Servidor corriendo en puerto ${PORT}`));

