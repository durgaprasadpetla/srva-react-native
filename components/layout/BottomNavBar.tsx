import React from 'react';
import { NavLink } from 'react-router-dom';
import { BOTTOM_NAV_LINKS } from '../../constants';

const BottomNavBar: React.FC = () => {
    return (
        <nav className="fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-gray-200 shadow-md flex justify-around items-center z-40 lg:hidden">
            {BOTTOM_NAV_LINKS.map((link) => (
                <NavLink
                    key={link.name}
                    to={link.path}
                    // Fix: Added 'end' prop for home link to ensure exact match
                    end={link.path === '/'}
                    className={({ isActive }) =>
                        `flex flex-col items-center justify-center w-full h-full transition-colors duration-200 ${
                            isActive
                                ? 'text-brand-primary'
                                : 'text-gray-500 hover:text-brand-accent'
                        }`
                    }
                >
                    {link.icon}
                    <span className="text-xs font-medium mt-1">{link.name}</span>
                </NavLink>
            ))}
        </nav>
    );
};

export default BottomNavBar;