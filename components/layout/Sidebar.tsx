
import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getNavLinksForRole } from '../../constants';
import { Role } from '../../types';

const Sidebar: React.FC = () => {
  const { user } = useAuth();
  const links = user ? getNavLinksForRole(user.role as Role) : [];

  return (
    <aside className="hidden lg:flex z-30 w-64 bg-brand-primary text-white flex-col">
      <div className="h-20 flex items-center justify-between px-4 bg-brand-primary-dark">
        <h1 className="text-2xl font-bold text-white">SRVA partner</h1>
      </div>
      <nav className="flex-1 px-4 py-6 space-y-2">
        {links.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            end={link.path === '/'}
            className={({ isActive }) =>
              `flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors duration-200 ${
                isActive
                  ? 'bg-brand-secondary text-brand-primary font-semibold'
                  : 'hover:bg-brand-primary-dark/50'
              }`
            }
          >
            <link.icon />
            <span>{link.name}</span>
          </NavLink>
        ))}
      </nav>
      <div className="p-4 border-t border-white/10">
        <p className="text-xs text-center text-gray-300">© 2024 SRVA partner</p>
      </div>
    </aside>
  );
};

export default Sidebar;
