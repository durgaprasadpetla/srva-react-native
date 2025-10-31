import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Header: React.FC = () => {
  const { user } = useAuth();

  if (!user) return null;

  return (
    <header className="h-16 bg-white shadow-sm flex-shrink-0 flex items-center justify-between px-4 sm:px-6">
      <h1 className="text-xl font-bold text-brand-primary">SRVA partner</h1>
      <div className="flex items-center space-x-2 sm:space-x-4">
        <div className="hidden sm:block text-right">
          <p className="font-semibold text-gray-800 text-sm">{user.name}</p>
          <p className="text-xs text-brand-accent">{user.role}</p>
        </div>
        <Link to="/profile" className="flex-shrink-0">
          <img
            src={user.profilePictureUrl}
            alt={user.name}
            className="h-10 w-10 rounded-full object-cover border-2 border-brand-secondary"
          />
        </Link>
      </div>
    </header>
  );
};

export default Header;