/**
 * ============================================
 * CONFIGURACIÓN GENERAL
 * ============================================
 */

// URL base de la API (Debe coincidir con la configuración del servidor Express)
const API = "http://localhost:3000/api/mascotas";

/**
 * ============================================
 * FUNCIÓN: loadMascotas
 * ============================================
 *
 * Obtiene las mascotas desde el backend (todas o filtradas por especie)
 * y las muestra en la tabla principal.
 *
 * Endpoint:
 * GET /mascotas  o  GET /mascotas?especie=Canino
 */
async function loadMascotas() {
  try {
    const especie = document.getElementById("filtroEspecie").value;
    const url = especie ? `${API}?especie=${especie}` : API;

    const res = await fetch(url);
    const mascotas = await res.json();

    const tabla = document.getElementById("mascotaList");
    if (!tabla) return; // Salvaguarda por si el script se carga en otra página

    tabla.innerHTML = "";

    mascotas.forEach(m => {
      const tr = document.createElement("tr");
      // Usamos la propiedad _id que genera automáticamente MongoDB
      tr.innerHTML = `
        <td><strong>${m.nombre}</strong></td>
        <td>${m.especie}</td>
        <td>${m.raza || "-"}</td>
        <td>${m.dueno ? m.dueno.nombre : "-"}</td>
        <td>${m.consultas.length}</td>
        <td>
          <a href="details.html?id=${m._id}">📄 Ficha</a>
          <a href="edit.html?id=${m._id}">✏️ Editar</a>
          <button onclick="deleteMascota('${m._id}')">🗑️</button>
        </td>
      `;
      tabla.appendChild(tr);
    });
  } catch (error) {
    console.error("Error al cargar las mascotas:", error);
  }
}

/**
 * ============================================
 * FUNCIÓN: deleteMascota
 * ============================================
 *
 * Elimina una mascota y recarga la tabla.
 *
 * Endpoint:
 * DELETE /mascotas/:id
 */
async function deleteMascota(id) {
  if (!confirm("¿Estás seguro de que deseas eliminar esta mascota y todas sus consultas?")) return;

  try {
    const res = await fetch(`${API}/${id}`, { method: "DELETE" });
    if (res.ok) {
      loadMascotas(); // Recarga la tabla sin reiniciar la página
    } else {
      alert("No se pudo eliminar la mascota");
    }
  } catch (error) {
    console.error("Error al eliminar:", error);
  }
}

// Exponer las funciones al objeto global window para que el HTML las encuentre
window.deleteMascota = deleteMascota;
window.loadMascotas = loadMascotas;

/**
 * ============================================
 * CARGA INICIAL
 * ============================================
 */
document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("mascotaList")) {
    loadMascotas();
  }
});
