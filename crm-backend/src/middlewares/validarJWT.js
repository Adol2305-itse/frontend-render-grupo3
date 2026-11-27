const jwt = require('jsonwebtoken');

const validarJWT = (req, res, next) => {

  try {

    // 1️⃣ leer header
    const authHeader = req.header('Authorization');

    if (!authHeader) {
      return res.status(401).json({
        ok: false,
        mensaje: 'Token requerido'
      });
    }

    // 2️⃣ quitar Bearer
    const token = authHeader.replace('Bearer ', '');

    console.log("TOKEN RECIBIDO:", token);

    // 3️⃣ verificar token
    const payload = jwt.verify(token, process.env.JWT_SECRET);

    console.log("PAYLOAD:", payload);
    console.log("SECRET USADO:", process.env.JWT_SECRET);
    console.log("ROL:", payload.rol);
    
    // 4️⃣ guardar usuario en request
    req.usuario = payload;

    next();

  } catch (error) {

    console.log("ERROR JWT:", error.message);

    return res.status(401).json({
      ok: false,
      mensaje: 'Token no válido'
    });
  }
};

module.exports = validarJWT;