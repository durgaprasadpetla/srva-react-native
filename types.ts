
export enum Role {
  SUPER_ADMIN = 'Super Admin',
  ADMIN = 'Admin',
  EMPLOYEE = 'Employee',
  PARTNER = 'Partner',
}

export enum LeadStatus {
  HOT = 'Hot',
  WARM = 'Warm',
  COLD = 'Cold',
  PENDING_APPROVAL = 'Pending Approval',
  WON = 'Won',
  LOST = 'Lost',
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  profilePictureUrl: string;
  isActive: boolean;
  createdAt: string;
}

export interface Activity {
  date: string;
  note: string;
}

export interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  status: LeadStatus;
  notes: string;
  revenue?: number;
  activityLog: Activity[];
  createdBy: string; // User ID
  handledBy: string; // User ID
  createdAt: string;
}

export interface Banner {
  id:string;
  title: string;
  imageUrl: string;
  ctaLink: string;
  isActive: boolean;
  forRoles: Role[];
}

export interface Tutorial {
    id: string;
    title: string;
    description: string;
    videoUrl: string; // e.g., YouTube embed URL
    forRoles: Role[];
}

export interface Product {
  id: string;
  name: string;
  bannerImageUrl: string;
  description: string;
  brochureUrl: string; // URL to a PDF file
  isFeatured?: boolean;
  earningText?: string;
  iconUrl?: string;
  tag?: string;
}