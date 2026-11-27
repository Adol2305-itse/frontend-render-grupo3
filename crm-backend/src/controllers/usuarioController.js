const Usuario = require('../models/Usuario');

//-inea nueva de encriptamiento ---
const bcrypt = require('bcryptjs');
//---------------------------------

// Crear nuevo usuario
const crearUsuario = async (req, res) => {
  try {
    const { nombre, email, password, rol } = req.body;

    //const nuevoUsuario = new Usuario({
    //  nombre,
    //  email,
    //  password,
   //   rol
   // });
  // Encriptar contraseña se reemplazo por la de arriba
   const salt = bcrypt.genSaltSync(10);
   const passwordHash = bcrypt.hashSync(password, salt);

   const nuevoUsuario = new Usuario({
      nombre,
      email,
      password: passwordHash,
      rol
    });

    const usuarioGuardado = await nuevoUsuario.save();

    res.status(201).json({
      ok: true,
      usuario: usuarioGuardado
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      ok: false,
      mensaje: 'Error al crear usuario',
      error: error.message
    });
  }
};

// Obtener todos los usuarios
const obtenerUsuarios = async (req, res) => {
  try {

    const usuarios = await Usuario.find();

    res.status(200).json({
      ok: true,
      total: usuarios.length,
      usuarios
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      ok: false,
      mensaje: 'Error al obtener usuarios',
      error: error.message
    });
  }
};

// Actualizar usuario recordando usar criterio
const actualizarUsuario = async (req, res) => {
  try {

    const { id } = req.params;
    const datosActualizar = req.body;

    const usuarioActualizado = await Usuario.findByIdAndUpdate(
      id,
      datosActualizar,
      { new: true }
    );

    if (!usuarioActualizado) {
      return res.status(404).json({
        ok: false,
        mensaje: 'Usuario no encontrado'
      });
    }

    res.status(200).json({
      ok: true,
      usuario: usuarioActualizado
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      ok: false,
      mensaje: 'Error al actualizar usuario',
      error: error.message
    });
  }
};

// Eliminar usuario especifico
const eliminarUsuario = async (req, res) => {
  try {

    const { id } = req.params;

    const usuarioEliminado = await Usuario.findByIdAndDelete(id);

    if (!usuarioEliminado) {
      return res.status(404).json({
        ok: false,
        mensaje: 'Usuario no encontrado'
      });
    }

    res.status(200).json({
      ok: true,
      mensaje: 'Usuario eliminado correctamente'
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      ok: false,
      mensaje: 'Error al eliminar usuario',
      error: error.message
    });
  }
};

// Adicion a la consulta de usuarios,nput y delete
module.exports = {
  crearUsuario,
  obtenerUsuarios,
  actualizarUsuario,
  eliminarUsuario
};
//module.exports = {
  //crearUsuario
//};

