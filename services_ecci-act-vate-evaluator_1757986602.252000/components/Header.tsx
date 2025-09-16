import React from 'react';
import type { User } from '../types';

interface HeaderProps {
  user: User | null;
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, onLogout }) => {
  return (
    <header className="bg-[#00b0f0] text-white p-4 shadow-md flex justify-between items-center">
      <div className="flex items-center">
        <img 
          src="https://activate.ecci.edu.co/assets/img/logo_ecci_positivo.png" 
          alt="Logo ECCI" 
          className="h-10 mr-4"
        />
        <img
            src="https://activate.ecci.edu.co/assets/img/logo_activate.png"
            alt="Logo Actívate"
            className="h-12"
        />
      </div>
      {user && (
        <div className="flex items-center">
          <span className="hidden sm:inline mr-4 text-right">
            Hola, {user.name} <br/>
            <span className="text-xs opacity-80">{user.role}</span>
          </span>
          <button
            onClick={onLogout}
            className="bg-pink-500 hover:bg-pink-600 text-white font-bold py-2 px-4 rounded-full transition duration-300 ease-in-out transform hover:scale-105"
          >
            Cerrar Sesión
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;