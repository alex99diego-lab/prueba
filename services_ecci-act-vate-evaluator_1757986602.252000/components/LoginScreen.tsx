
import React, { useState } from 'react';
import Spinner from './Spinner';

interface LoginScreenProps {
  onLogin: (username: string, password: string) => void;
  error: string;
  isLoading: boolean;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin, error, isLoading }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim() && password.trim()) {
      onLogin(username.trim(), password.trim());
    }
  };

  return (
    <div className="flex items-center justify-center pt-16">
      <div className="w-full max-w-md bg-white rounded-xl shadow-2xl p-8 border-t-8 border-[#00b0f0]">
        <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800">Bienvenido, Jurado</h1>
            <p className="text-gray-500 mt-2">Ingrese sus credenciales para comenzar</p>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label htmlFor="username" className="block text-gray-700 text-sm font-bold mb-2">
              Nombre de Usuario
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Ej: j.perez"
              className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-[#00b0f0]"
              disabled={isLoading}
              autoComplete="username"
            />
          </div>
           <div className="mb-6">
            <label htmlFor="password" className="block text-gray-700 text-sm font-bold mb-2">
              Contraseña
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="********"
              className="shadow appearance-none border rounded w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-[#00b0f0]"
              disabled={isLoading}
              autoComplete="current-password"
            />
          </div>
          {error && <p className="text-red-500 text-xs italic mb-4">{error}</p>}
          <div className="flex items-center justify-center">
            <button
              type="submit"
              className="bg-[#00b0f0] hover:bg-[#009ad8] text-white font-bold py-3 px-6 rounded-full w-full flex items-center justify-center transition duration-300 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed"
              disabled={isLoading || !username || !password}
            >
              {isLoading ? <Spinner /> : 'Ingresar'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginScreen;