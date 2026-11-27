// Agregamos el GET
const express = require('express');
const router = express.Router();
// ✅ IMPORTANTE — importar middleware
const { verificarToken } = require('../middlewares/authMiddleware');

const {
  crearUsuario,
  obtenerUsuarios,
  actualizarUsuario,
  eliminarUsuario
} = require('../controllers/usuarioController');

router.post('/', crearUsuario);
//router.get('/', obtenerUsuarios);
router.get('/', verificarToken, obtenerUsuarios);
//router.put('/:id', actualizarUsuario);
router.put('/:id', verificarToken, actualizarUsuario);
//router.delete('/:id', eliminarUsuario);
router.delete('/:id', verificarToken, eliminarUsuario);

module.exports = router;
//const express = require('express');
//const router = express.Router();
//const { crearUsuario } = require('../controllers/usuarioController');

//router.post('/', crearUsuario);
//module.exports = router;