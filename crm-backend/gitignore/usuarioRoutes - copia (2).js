const express = require('express');
const router = express.Router();

const {
  crearUsuario,
  obtenerUsuarios,
  actualizarUsuario,
  eliminarUsuario
} = require('../controllers/usuarioController');

// ✅ middleware de autenticación (EL QUE YA FUNCIONA)
//const { verificarToken } = require('../middlewares/authMiddleware');
const validarJWT = require('../middlewares/validarJWT');

// ✅ middleware de roles
const tieneRol = require('../middlewares/tieneRol');
console.log("verificarToken:", verificarToken);
console.log("obtenerUsuarios:", obtenerUsuarios);

// ===============================
// RUTAS
// ===============================

// ✅ crear usuario (PÚBLICO)
router.post('/', crearUsuario);

// ✅ cualquier usuario logueado puede ver
router.get(
  '/',
  verificarToken,
  obtenerUsuarios
);

// ✅ cualquier usuario logueado puede actualizar
router.put(
  '/:id',
  verificarToken,
  actualizarUsuario
);

// 🔥 SOLO ADMIN puede eliminar
router.delete(
  '/:id',
  verificarToken,
  tieneRol('admin'), // ← tu Mongo usa "admin"
  eliminarUsuario
);

module.exports = router;