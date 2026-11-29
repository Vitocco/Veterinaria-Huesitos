const express = require("express");
const path = require("path");
require("dotenv").config();
const connectDB = require("./db");

const app = express();

// Middlewares
app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "frontend")));

// DB
connectDB();

// llamada a las rutas de la API
app.use("/api/mascotas", require("./routes/mascotas"));

// llamada al frontend
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "frontend", "index.html"));
});

app.listen(3000, () => {
  console.log("API escuchando en http://localhost:3000");
});
