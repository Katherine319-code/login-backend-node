const express = require('express');
const cors = require('cors');
require('dotenv').config();
const authRoutes = require('./routes/authRoutes');

const app = express();

// Middlewares
app.use(cors()); // Permite que tu React (puerto 3000/5173) se conecte
app.use(express.json()); // Permite leer JSON en el body

// Rutas
// Nota: Ajusté las rutas según lo que escribiste en tu archivo api/auth.ts
app.use('/api/auth', authRoutes); // Para /api/auth/login
app.use('/auth', authRoutes);     // Para /auth/register

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Servidor corriendo en el puerto ${PORT}`));

