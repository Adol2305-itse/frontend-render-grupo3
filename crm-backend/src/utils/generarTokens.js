const jwt = require("jsonwebtoken");

// ACCEDER AL TOKEN (corto)
const generarAccessToken = (usuario) => {
  return jwt.sign(
    {
      id: usuario._id,
      rol: usuario.rol      // ⭐ IMPORTANTE
    },
    process.env.JWT_SECRET,
    { expiresIn: "15m" }
  );
};

// REFRESH TOKEN (largo)
const generarRefreshToken = (usuario) => {
  return jwt.sign(
    {
      id: usuario._id,
      rol: usuario.rol   // ⭐ AGREGAR ESTO
    },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: "7d" }
  );
};

module.exports = {
  generarAccessToken,
  generarRefreshToken
};