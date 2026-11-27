
const express = require('express');
const router = express.Router();

const {
  crearUsuario,
  obtenerUsuarios,
  actualizarUsuario,
  eliminarUsuario
} = require('../controllers/usuarioController');

// ✅ ÚNICO middleware de autenticación
const validarJWT = require('../middlewares/validarJWT');

// ✅ middleware de roles
const tieneRol = require('../middlewares/tieneRol');


// ===============================
// RUTAS
// ===============================

// ✅ crear usuario (PÚBLICO)
router.post('/', crearUsuario);

// ✅ cualquier usuario logueado puede ver
router.get(
  '/',
  validarJWT,
  obtenerUsuarios
);

// ✅ cualquier usuario logueado puede actualizar
router.put(
  '/:id',
  validarJWT,
  actualizarUsuario
);

// 🔥 SOLO ADMIN puede eliminar
router.delete(
  '/:id',
  validarJWT,
  tieneRol('admin'),
  eliminarUsuario
);

module.exports = router;
//const { verificarToken } = require('../middlewares/authMiddleware');
