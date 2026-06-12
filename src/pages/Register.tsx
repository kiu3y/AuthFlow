import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthLayout } from '../components/AuthLayout';
import { Input } from '../components/Input';
import { RegisterFormData } from '../types/auth';
import toast from 'react-hot-toast';
import { api, storeToken } from '../lib/api';
import { axiosErrorMessage } from '../lib/errors';

export const Register: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<RegisterFormData>({
    username: '',
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);

  const validateEmail = (email: string) => {
    return email.endsWith('@gmail.com') || email.endsWith('@outlook.com');
  };

  const validatePassword = (password: string) => {
    const minLength = 8;
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

    return (
      password.length >= minLength &&
      hasUpperCase &&
      hasLowerCase &&
      hasNumbers &&
      hasSpecialChar
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateEmail(formData.email)) {
      toast.error('El correo electrónico debe ser de Gmail o Outlook');
      return;
    }

    if (formData.username.length < 6) {
      toast.error('El nombre de usuario debe tener al menos 6 caracteres');
      return;
    }

    if (!validatePassword(formData.password)) {
      toast.error('La contraseña debe tener al menos 8 caracteres, una mayúscula, una minúscula, un número y un carácter especial');
      return;
    }

    setLoading(true);

    try {
      const response = await api.post('/auth/register', formData);
      storeToken(response.data.token);
      navigate('/home');
    } catch (error: unknown) {
      const message = axiosErrorMessage(error, 'Error al registrar usuario');
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout 
      title="Registro" 
      backgroundImage="https://images.unsplash.com/photo-1539721972319-f0e80a00d424?auto=format&fit=crop&q=80"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Nombre de Usuario"
          type="text"
          value={formData.username}
          onChange={(e) => setFormData({ ...formData, username: e.target.value })}
          required
          minLength={6}
          disabled={loading}
        />
        <Input
          label="Correo Electrónico"
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          required
          disabled={loading}
        />
        <Input
          label="Contraseña"
          type="password"
          value={formData.password}
          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
          required
          disabled={loading}
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-200 disabled:opacity-50"
          disabled={loading}
        >
          {loading ? 'Registrando...' : 'Registrarse'}
        </button>
        <p className="text-center text-gray-400 mt-4">
          ¿Ya tienes una cuenta?{' '}
          <Link to="/login" className="text-blue-400 hover:text-blue-300">
            Inicia Sesión
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
};
