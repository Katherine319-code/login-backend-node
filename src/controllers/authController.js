const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const users = require('../models/userModel');

exports.register = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Verificar si ya existe
        const existingUser = users.find(u => u.email === email);
        if (existingUser) return res.status(400).send("El usuario ya existe");

        // Encriptar contraseña
        const hashedPassword = await bcrypt.hash(password, 10);
        
        // Guardar
        users.push({ email, password: hashedPassword });
        
        res.status(201).send("Usuario registrado");
    } catch (error) {
        res.status(500).send("Error en el servidor");
    }
};

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Buscar usuario
        const user = users.find(u => u.email === email);
        if (!user) return res.status(401).send("Credenciales incorrectas");

        // Validar contraseña
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(401).send("Credenciales incorrectas");

        // Crear Token JWT
        const token = jwt.sign({ email: user.email }, process.env.JWT_SECRET, { expiresIn: '1h' });

        res.json({ token });
    } catch (error) {
        res.status(500).send("Error en el servidor");
    }
};