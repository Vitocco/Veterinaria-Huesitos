// usamos mongoose
const mongoose = require("mongoose");

// Creamos el subdocumento Dueño (un solo objeto embebido)
const DuenoSchema = new mongoose.Schema({
  nombre: { type: String, required: [true, "El nombre del dueño es obligatorio"] },
  rut: { type: String, required: true },
  telefono: String,
  email: String,
  comuna: String
}, { _id: false });

// Creamos el subdocumento Consulta (incorporamos validación en algunos campos)
const ConsultaSchema = new mongoose.Schema({
  fecha: { type: Date, default: Date.now },
  motivo: { type: String, required: [true, "El motivo es obligatorio"] },
  veterinario: { type: String, required: true },
  diagnostico: String,
  tratamiento: String,
  costo: { type: Number, required: true, min: [0, "El costo no puede ser negativo"] }
}, { _id: true });

// Creamos el documento principal Mascota
const MascotaSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  especie: { type: String, required: true },
  raza: String,
  sexo: { type: String, enum: ["M", "H"] },
  fechaNacimiento: Date,
  peso: Number,
  dueno: DuenoSchema,          // objeto embebido
  consultas: [ConsultaSchema], // será un arreglo
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Mascota", MascotaSchema);
