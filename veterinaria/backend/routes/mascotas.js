const express = require("express");
const router = express.Router();
const Mascota = require("../models/Mascota");

/*
 * ==========================================
 * RUTAS PARA GESTIÓN DE MASCOTAS
 * Directorio raíz del proyecto: /mascotas
 * ==========================================
 */

/**
 * ------------------------------------------------
 * 1. CREAR UNA MASCOTA
 * ------------------------------------------------
 * POST /mascotas
 *
 * Crea una nueva mascota con su dueño en la base de datos.
 *
 * Datos mínimos esperados (ejemplo):
 * {
 *   "nombre": "Rocky",
 *   "especie": "Canino",
 *   "dueno": { "nombre": "Maria Fernanda Soto", "rut": "12345678-9" }
 * }
 *
 * Respuestas posibles:
 * - 201: Mascota creada correctamente
 * - 400: Error de validación o datos inválidos
 */
router.post("/", async (req, res) => {
  try {
    const mascota = new Mascota(req.body);
    await mascota.save();
    res.status(201).json(mascota);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

/**
 * ------------------------------------------------
 * 2. ACTUALIZAR UNA MASCOTA
 * ------------------------------------------------
 * PUT /mascotas/:id
 *
 * Actualiza los datos de una mascota existente (incluido su dueño).
 *
 * Params:
 * - id: ID de la mascota
 *
 * Respuestas:
 * - 200: Mascota actualizada
 * - 400: Error de validación o ID inválido
 */
router.put("/:id", async (req, res) => {
  try {
    const mascota = await Mascota.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true } // Devuelve el documento actualizado y valida
    );
    res.json(mascota);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

/**
 * ------------------------------------------------
 * 3. ELIMINAR UNA MASCOTA
 * ------------------------------------------------
 * DELETE /mascotas/:id
 *
 * Elimina una mascota (y con ella todas sus consultas embebidas).
 *
 * Respuestas:
 * - 200: Mascota eliminada
 * - 400: Error al eliminar
 */
router.delete("/:id", async (req, res) => {
  try {
    await Mascota.findByIdAndDelete(req.params.id);
    res.json({ message: "Mascota eliminada" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

/**
 * ------------------------------------------------
 * 4. AGREGAR CONSULTA A UNA MASCOTA
 * ------------------------------------------------
 * POST /mascotas/:id/consultas
 *
 * Agrega una consulta al arreglo `consultas` (subdocumento).
 *
 * Body (ejemplo):
 * {
 *   "motivo": "Vomitos y decaimiento",
 *   "veterinario": "Dr. Felipe Rojas",
 *   "diagnostico": "Gastroenteritis leve",
 *   "tratamiento": "Metronidazol 250mg cada 12h",
 *   "costo": 28000
 * }
 *
 * Respuestas:
 * - 200: Consulta agregada
 * - 400: Error de validación (por ejemplo, costo negativo)
 */
router.post("/:id/consultas", async (req, res) => {
  try {
    const mascota = await Mascota.findById(req.params.id);
    mascota.consultas.push(req.body);
    await mascota.save();
    res.json(mascota);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

/**
 * ------------------------------------------------
 * 5. ELIMINAR UNA CONSULTA
 * ------------------------------------------------
 * DELETE /mascotas/:mascotaId/consultas/:consultaId
 *
 * Elimina una consulta específica de una mascota.
 *
 * Respuestas:
 * - 200: Consulta eliminada
 * - 400: Error al eliminar
 */
router.delete("/:mascotaId/consultas/:consultaId", async (req, res) => {
  try {
    const mascota = await Mascota.findById(req.params.mascotaId);
    mascota.consultas.id(req.params.consultaId).deleteOne();
    await mascota.save();
    res.json(mascota);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

/**
 * ------------------------------------------------
 * 6. LISTAR TODAS LAS MASCOTAS
 * ------------------------------------------------
 * GET /mascotas
 *
 * Devuelve todas las mascotas almacenadas.
 * Opcional: ?especie=Canino filtra por especie.
 */
router.get("/", async (req, res) => {
  try {
    const filtro = req.query.especie ? { especie: req.query.especie } : {};
    res.json(await Mascota.find(filtro).sort({ nombre: 1 }));
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

/**
 * ------------------------------------------------
 * 7. OBTENER UNA MASCOTA POR ID
 * ------------------------------------------------
 * GET /mascotas/:id
 */
router.get("/:id", async (req, res) => {
  try {
    res.json(await Mascota.findById(req.params.id));
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router; // obligatorio exportar la ruta elegida
