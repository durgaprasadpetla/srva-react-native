import React from 'react';
import { Role } from './types';

// FIX: Rewritten using React.createElement to be valid in a .ts file and resolve JSX parsing errors.
const IconWrapper = ({ children }: { children: React.ReactNode }) => (
    React.createElement('svg', {
        height: "24",
        width: "24",
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2",
        strokeLinecap: "round",
        strokeLinejoin: "round"
    }, children)
);

// FIX: Rewritten using React.createElement to be valid in a .ts file.
const HomeIcon = () => React.createElement(IconWrapper, null, React.createElement('path', { d: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" }));
// FIX: Rewritten using React.createElement to be valid in a .ts file.
const LeadsIcon = () => React.createElement(IconWrapper, null, React.createElement('path', { d: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm-9 3a2 2 0 11-4 0 2 2 0 014 0z" }));
// FIX: Rewritten using React.createElement to be valid in a .ts file.
const ProductsIcon = () => React.createElement(IconWrapper, null, React.createElement('path', { d: "M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" }));
// FIX: Rewritten using React.createElement to be valid in a .ts file.
const UsersIcon = () => React.createElement(IconWrapper, null, React.createElement('path', { d: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197m0 0A5.995 5.995 0 0012 13a5.995 5.995 0 00-3-5.197m-3 0A5.995 5.995 0 006 7a5.995 5.995 0 00-3 5.197z" }));
// FIX: Rewritten using React.createElement to be valid in a .ts file.
const BannersIcon = () => React.createElement(IconWrapper, null, React.createElement('path', { d: "M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6H8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" }));
// FIX: Rewritten using React.createElement to be valid in a .ts file.
const TrainingsIcon = () => React.createElement(IconWrapper, null, React.createElement('path', { d: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" }));
// FIX: Rewritten using React.createElement to be valid in a .ts file.
const ProfileIcon = () => React.createElement(IconWrapper, null, React.createElement('path', { d: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" }));

const ALL_NAV_LINKS = [
  { name: 'Home', path: '/', icon: HomeIcon, roles: [Role.SUPER_ADMIN, Role.ADMIN, Role.EMPLOYEE, Role.PARTNER] },
  { name: 'Leads', path: '/leads', icon: LeadsIcon, roles: [Role.SUPER_ADMIN, Role.ADMIN, Role.EMPLOYEE, Role.PARTNER] },
  { name: 'Products', path: '/products', icon: ProductsIcon, roles: [Role.SUPER_ADMIN, Role.ADMIN, Role.EMPLOYEE, Role.PARTNER] },
  { name: 'Users', path: '/users', icon: UsersIcon, roles: [Role.SUPER_ADMIN, Role.ADMIN] },
  { name: 'Banners', path: '/banners', icon: BannersIcon, roles: [Role.SUPER_ADMIN] },
  { name: 'Trainings', path: '/trainings', icon: TrainingsIcon, roles: [Role.SUPER_ADMIN, Role.ADMIN, Role.EMPLOYEE, Role.PARTNER] },
  { name: 'Profile', path: '/profile', icon: ProfileIcon, roles: [Role.SUPER_ADMIN, Role.ADMIN, Role.EMPLOYEE, Role.PARTNER] },
];

export const getNavLinksForRole = (role: Role) => {
  return ALL_NAV_LINKS.filter(link => link.roles.includes(role));
};

// FIX: Rewritten using React.createElement to be valid in a .ts file.
export const BOTTOM_NAV_LINKS = [
    { name: 'Home', path: '/', icon: React.createElement(HomeIcon) },
    { name: 'Leads', path: '/leads', icon: React.createElement(LeadsIcon) },
    { name: 'Products', path: '/products', icon: React.createElement(ProductsIcon) },
    { name: 'Trainings', path: '/trainings', icon: React.createElement(TrainingsIcon) },
    { name: 'Profile', path: '/profile', icon: React.createElement(ProfileIcon) },
];
