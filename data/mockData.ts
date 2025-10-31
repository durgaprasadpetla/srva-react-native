


import { User, Lead, Banner, Tutorial, Role, LeadStatus, Product } from '../types';

export const MOCK_USERS: User[] = [
  {
    id: 'user-1',
    name: 'Srinivas K',
    email: 'srinivas.k@srvapartner.com',
    role: Role.SUPER_ADMIN,
    profilePictureUrl: 'https://i.pravatar.cc/150?u=user-1',
    isActive: true,
    createdAt: '2023-01-10T10:00:00Z',
  },
  {
    id: 'user-2',
    name: 'Lakshmi P',
    email: 'lakshmi.p@srvapartner.com',
    role: Role.ADMIN,
    profilePictureUrl: 'https://i.pravatar.cc/150?u=user-2',
    isActive: true,
    createdAt: '2023-01-15T11:30:00Z',
  },
  {
    id: 'user-3',
    name: 'Arjun R',
    email: 'arjun.r@srvapartner.com',
    role: Role.EMPLOYEE,
    profilePictureUrl: 'https://i.pravatar.cc/150?u=user-3',
    isActive: true,
    createdAt: '2023-02-01T09:00:00Z',
  },
  {
    id: 'user-4',
    name: 'Anusha C',
    email: 'anusha.c@srvapartner.com',
    role: Role.PARTNER,
    profilePictureUrl: 'https://i.pravatar.cc/150?u=user-4',
    isActive: true,
    createdAt: '2023-03-05T14:00:00Z',
  },
  {
    id: 'user-5',
    name: 'Rohan V',
    email: 'rohan.v@srvapartner.com',
    role: Role.EMPLOYEE,
    profilePictureUrl: 'https://i.pravatar.cc/150?u=user-5',
    isActive: false,
    createdAt: '2023-02-20T16:45:00Z',
  },
];

export const MOCK_LEADS: Lead[] = [
  {
    id: 'lead-1',
    name: 'Innovate Corp',
    email: 'contact@innovatecorp.com',
    phone: '555-0101',
    status: LeadStatus.HOT,
    notes: 'Very interested in our enterprise solution. Follow up scheduled for next week.',
    revenue: 50000,
    activityLog: [
      { date: '2024-07-20T10:00:00Z', note: 'Initial contact made by Anusha C.' },
      { date: '2024-07-22T14:30:00Z', note: 'Demo scheduled by Arjun R.' }
    ],
    createdBy: 'user-4',
    handledBy: 'user-3',
    createdAt: '2024-07-20T09:00:00Z',
  },
  {
    id: 'lead-2',
    name: 'Solutions Inc',
    email: 'info@solutions.inc',
    phone: '555-0102',
    status: LeadStatus.WARM,
    notes: 'Considering our services, comparing with competitors.',
    revenue: 25000,
    activityLog: [{ date: '2024-07-18T11:00:00Z', note: 'Lead created from website form.' }],
    createdBy: 'user-4',
    handledBy: 'user-3',
    createdAt: '2024-07-18T11:00:00Z',
  },
  {
    id: 'lead-3',
    name: 'Global Tech',
    email: 'sales@globaltech.com',
    phone: '555-0103',
    status: LeadStatus.WON,
    notes: 'Contract signed. Onboarding process started.',
    revenue: 75000,
    activityLog: [{ date: '2024-06-10T10:00:00Z', note: 'Deal closed by Lakshmi P.' }],
    createdBy: 'user-2',
    handledBy: 'user-2',
    createdAt: '2024-05-01T15:00:00Z',
  },
  {
    id: 'lead-4',
    name: 'Startup Ventures',
    email: 'ceo@startupventures.io',
    phone: '555-0104',
    status: LeadStatus.COLD,
    notes: 'Budget constraints at the moment. Will revisit in Q4.',
    activityLog: [{ date: '2024-07-01T12:00:00Z', note: 'Initial call, interested but no budget.' }],
    createdBy: 'user-4',
    handledBy: 'user-5',
    createdAt: '2024-07-01T12:00:00Z',
  },
];

export const MOCK_BANNERS: Banner[] = [
  {
    id: 'banner-1',
    title: 'New Feature: Advanced Reporting',
    imageUrl: 'https://placehold.co/600x200/7c3aed/white?text=New+Feature!',
    ctaLink: '/tutorials',
    isActive: true,
    forRoles: [Role.ADMIN, Role.SUPER_ADMIN],
  },
  {
    id: 'banner-2',
    title: 'Q3 Partner Program Kick-off',
    imageUrl: 'https://placehold.co/600x200/16a34a/white?text=Partner+Kick-off',
    ctaLink: '/profile',
    isActive: true,
    forRoles: [Role.PARTNER],
  },
  {
    id: 'banner-3',
    title: 'Complete Your Profile for Better Leads',
    imageUrl: 'https://placehold.co/600x200/f97316/white?text=Complete+Profile',
    ctaLink: '/profile',
    isActive: false,
    forRoles: [Role.EMPLOYEE, Role.PARTNER],
  }
];

export const MOCK_TUTORIALS: Tutorial[] = [
   {
    id: 'tut-1',
    title: 'Getting Started with the Dashboard',
    description: 'A quick overview of the main dashboard features and how to navigate the app.',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    forRoles: [Role.ADMIN, Role.SUPER_ADMIN, Role.EMPLOYEE, Role.PARTNER],
  },
  {
    id: 'tut-2',
    title: 'Managing Leads Effectively',
    description: 'Learn best practices for updating lead statuses, adding notes, and tracking activities.',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    forRoles: [Role.ADMIN, Role.SUPER_ADMIN, Role.EMPLOYEE],
  },
  {
    id: 'tut-3',
    title: 'User Management for Admins',
    description: 'A guide for Super Admins and Admins on how to add, edit, and deactivate users.',
    videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    forRoles: [Role.ADMIN, Role.SUPER_ADMIN],
  },
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'prod-featured',
    name: 'CREDIT SCORE MITRA',
    bannerImageUrl: 'https://zetapp.in/_next/image?url=https%3A%2F%2Fzetapp.in%2F_next%2Fstatic%2Fmedia%2FCreditScore.19325983.png&w=640&q=75',
    description: 'Help your customers check their credit score for free and earn.',
    brochureUrl: '#',
    isFeatured: true,
    earningText: 'Earn flat ₹5 on every customer who checks their credit score',
  },
  {
    id: 'prod-cc',
    name: 'Credit Cards',
    // Fix: Added missing bannerImageUrl property.
    bannerImageUrl: 'https://placehold.co/600x400/3b82f6/white?text=Credit+Cards',
    description: 'Sell credit cards from top banks.',
    brochureUrl: '#',
    isFeatured: false,
    earningText: 'Earn upto ₹4000',
    iconUrl: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGNsYXNzPSJoc2xvdC1pY29uIiB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjM2I4MmY2IiBzdHJva2Utd2lkdGg9IjEuNSIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj4KICA8cmVjdCB4PSIyIiB5PSI1IiB3aWR0aD0iMjAiIGhlaWdodD0iMTQiIHJ4PSIyIi8+CiAgPGxpbmUgeDE9IjIiIHkxPSIxMCIgeDI9IjIyIiB5Mj0iMTAiLz4KPC9zdmc+',
  },
  {
    id: 'prod-sbm-cc',
    name: 'SBM ZET Credit Card',
    // Fix: Added missing bannerImageUrl property.
    bannerImageUrl: 'https://placehold.co/600x400/8b5cf6/white?text=SBM+ZET+Card',
    description: 'A special co-branded credit card with great rewards.',
    brochureUrl: '#',
    isFeatured: false,
    earningText: 'Earn upto ₹1000',
    tag: 'Rupay UPI Credit Card',
    iconUrl: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiM4YjVlZmQiIHN0cm9rZS13aWR0aD0iMS41IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPgo8cGF0aCBkPSJNNiA5TDMgMTRoMTlsLTMtNSIvPgo8cGF0aCBkPSJNNiA5VjZIMjB2M2gtMVY5Ii8+CjxwYXRoIGQ9Ik0xMiAxNGwxLjUgMS41Ii8+CjxwYXRoIGQ9Ik04IDE0bDEuNSAxLjUiLz4KPC9zdmc+',
  },
  {
    id: 'prod-loan',
    name: 'Personal Loans',
    // Fix: Added missing bannerImageUrl property.
    bannerImageUrl: 'https://placehold.co/600x400/10b981/white?text=Personal+Loans',
    description: 'Offer personal loans to customers for their various needs.',
    brochureUrl: '#',
    isFeatured: false,
    earningText: 'Earn upto ₹1400',
    iconUrl: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiMzYjg0ZjYiIHN0cm9rZS13aWR0aD0iMS41IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPgo8cGF0aCBkPSJNMTEuNTQgMWEzIDMgMCAxIDAgMCA2IDMgMyAwIDAgMCAtMy0zWiIvPgo8cGF0aCBkPSJtMTggNmExIDAgMCAxIC44NS41bDEuOTggMy45NmExIDEgMCAwIDEgMCAxLjFsLTEuOTggMy45NmExIDEgMCAwIDEgLTEuNyAwLjVMMy4xNiAxMy42QTEgMSAwIDAgMSA0LjkgMTIuNzJaIi8+CjxwYXRoIGQ9Im0yMSAxOGwtNy00Ii8+CjxwYXRoIGQ9Im04IDd2Ii8+Cjwvc3ZnPg==',
  },
  {
    id: 'prod-bank',
    name: 'Bank Accounts',
    // Fix: Added missing bannerImageUrl property.
    bannerImageUrl: 'https://placehold.co/600x400/f97316/white?text=Bank+Accounts',
    description: 'Help users open savings or current accounts.',
    brochureUrl: '#',
    isFeatured: false,
    earningText: 'Earn upto ₹800',
    iconUrl: 'data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9IiNmOTdiMTYiIHN0cm9rZS13aWR0aD0iMS41IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPgo8cGF0aCBkPSJNMzYgMmgxOG0tMTggNWgxOG0tMTggNWgxOE0zIDE4aDE4Ii8+CjxwYXRoIGQ9Ik00IDEyTDQgMyIvPgo8cGF0aCBkPSJtMTIgMTIgMCAwLTktOSIvPgo8cGF0aCBkPSJtMjAgMTIgLDEyLTEyIi8+Cjwvc3ZnPg==',
  },
];