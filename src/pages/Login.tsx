import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthLayout } from '../components/AuthLayout';
import { Input } from '../components/Input';
import { LoginFormData } from '../types/auth';
import toast from 'react-hot-toast';
import { api, storeToken } from '../lib/api';
import { axiosErrorMessage } from '../lib/errors';

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<LoginFormData>({
    username: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await api.post('/auth/login', formData);
      storeToken(response.data.token);
      navigate('/home');
    } catch (error: unknown) {
      const message = axiosErrorMessage(
        error,
        'Usuario o contraseña inválidos, intenta con las credenciales correctas'
      );
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout 
      title="Iniciar Sesión" 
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
          {loading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
        </button>
        <p className="text-center text-gray-400 mt-4">
          ¿No tienes una cuenta?{' '}
          <Link to="/register" className="text-blue-400 hover:text-blue-300">
            Regístrate
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
};
