// 0. Cargar variables de entorno
require('dotenv').config();

// 1. Importar Express
const express = require('express');
const cors = require('cors');    //nuevo con Angular

//--------------------

//--------------------

// 2. Importar conexión a MongoDB
const conectarDB = require('./src/config/db');

// 2.1. Todas las peticiones que comiencen con /api/usuarios deben ir al archivo usuarioRoutes.js
const usuarioRoutes = require('./src/routes/usuarioRoutes');

// 1.1. Importar rutas (ruta incluida de seguridad)
const authRoutes = require('./src/routes/authRoutes');

// 3. Crear la aplicación
const app = express();

// 4. Conectar a MongoDB
conectarDB();

// 5. Middleware para manejar JSON
app.use(cors());          // 👈 PERMITE ANGULAR

// -------------Mas profesionalprobar despues ------------------
//app.use(cors({
//  origin: 'http://localhost:4200'
//}));
//-------------------ok-------------------//

app.use(express.json());

// Registrar rutas
app.use('/api/usuarios', usuarioRoutes);

//Registrar rutas (ANTES de app.listen)
app.use('/api/auth', authRoutes);

// Nueva ruta añadida para actualizar el token
app.use('/api/usuarios', require('./src/routes/usuarioRoutes'));
app.use('/api/auth', authRoutes);

// 6. Definir el puerto desde .env

const PORT = process.env.PORT || 3000;

// 7. Ruta básica de prueba
app.get('/', (req, res) => {
  res.send('Servidor Express funcionando 🚀');
});

// 8. Levantar el servidor

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
