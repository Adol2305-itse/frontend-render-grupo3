const jwt = require("jsonwebtoken");

const validarJWT = (req, res, next) => {

  const authHeader = req.header("Authorization");

  if (!authHeader) {
    return res.status(401).json({
      ok: false,
      mensaje: "Token requerido"
    });
  }

  try {

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    req.usuario = decoded; // guardamos datos del token

    next();

  } catch (error) {
    return res.status(401).json({
      ok: false,
      mensaje: "Token inválido"
    });
  }
};

module.exports = validarJWT;