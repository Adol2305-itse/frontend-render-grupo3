// todo esto se cambia al implementar el refresh del TOKEN -------------
//const express = require('express');
//const router = express.Router();
//const { login } = require('../controllers/authController');
//// Ruta login
//router.post('/login', login);
//module.exports = router;
const express = require('express');
const router = express.Router();

const {
  login,
  renovarToken
} = require('../controllers/authController');

// LOGIN
router.post('/login', login);

// REFRESH TOKEN
router.post('/refresh', renovarToken);

module.exports = router;