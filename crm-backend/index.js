// ========================================
// CRM BACKEND - PUNTO DE ENTRADA
// ========================================

// 1. Cargar variables de entorno
require('dotenv').config();

// 2. Importar dependencias
const express = require('express');
const cors = require('cors');

// 3. Importar conexión a MongoDB
const conectarDB = require('./src/config/db');

// 4. Importar rutas
const usuarioRoutes = require('./src/routes/usuarioRoutes');
const authRoutes = require('./src/routes/authRoutes');

// 5. Crear aplicación Express
const app = express();

// 6. Conectar a MongoDB
conectarDB();

// 7. Middlewares globales
app.use(cors());
app.use(express.json());

// 8. Ruta básica de prueba
app.get('/', (req, res) => {
  res.send('Servidor Express funcionando 🚀');
});

// 9. Registrar rutas de la API
app.use('/api/usuarios', usuarioRoutes);
app.use('/api/auth', authRoutes);

// 10. Puerto
const PORT = process.env.PORT || 3000;

// 11. Levantar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
