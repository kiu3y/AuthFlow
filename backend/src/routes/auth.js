import express from 'express';
import { User } from '../models/User.js';
import jwt from 'jsonwebtoken';
import { auth } from '../middleware/auth.js';
import { authRateLimiter } from '../middleware/rateLimiter.js';
import {
  validateRegistrationInput,
  validateLoginInput,
} from '../utils/validation.js';

const router = express.Router();

router.use(authRateLimiter);

router.post('/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const validationError = validateRegistrationInput({ username, email, password });
    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    const normalizedUsername = username.trim();
    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({
      $or: [{ username: normalizedUsername }, { email: normalizedEmail }],
    });
    if (existingUser) {
      if (existingUser.username === normalizedUsername) {
        return res.status(400).json({ message: 'Usuario no válido, ingresa otro nombre de usuario' });
      }
      return res.status(400).json({ message: 'Este correo ya existe, ingresa otro correo diferente' });
    }

    const user = new User({
      username: normalizedUsername,
      email: normalizedEmail,
      password,
    });
    await user.save();

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '24h' });
    res.status(201).json({ token });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const message = Object.values(error.errors)[0]?.message || 'Datos de registro inválidos';
      return res.status(400).json({ message });
    }
    res.status(500).json({ message: 'Error en el servidor' });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    const validationError = validateLoginInput({ username, password });
    if (validationError) {
      return res.status(401).json({ message: validationError });
    }

    const user = await User.findOne({ username: username.trim() });
    if (!user) {
      return res.status(401).json({ message: 'Usuario o contraseña inválidos, intenta con las credenciales correctas' });
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Usuario o contraseña inválidos, intenta con las credenciales correctas' });
    }

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '24h' });
    res.json({ token });
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor' });
  }
});

router.get('/me', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: 'Error en el servidor' });
  }
});

export default router;
