

import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import { User, Lead, Banner, Tutorial, Product, Role } from '../types';
import { MOCK_USERS, MOCK_LEADS, MOCK_BANNERS, MOCK_TUTORIALS, MOCK_PRODUCTS } from '../data/mockData';

interface DataContextType {
  users: User[];
  leads: Lead[];
  banners: Banner[];
  tutorials: Tutorial[];
  products: Product[];
  findUserById: (id: string) => User | undefined;
  updateUser: (updatedUser: User) => void;
  addUser: (userData: { name: string; email: string; role: Role }) => void;
  updateLead: (updatedLead: Lead) => void;
  addLead: (newLead: Lead) => void;
  updateBanner: (updatedBanner: Banner) => void;
  deleteBanner: (bannerId: string) => void;
  addBanner: (newBanner: Banner) => void;
  addTutorial: (newTutorial: Tutorial) => void;
  addProduct: (newProduct: Product) => void;
  updateProduct: (updatedProduct: Product) => void;
  deleteProduct: (productId: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [leads, setLeads] = useState<Lead[]>(MOCK_LEADS);
  const [banners, setBanners] = useState<Banner[]>(MOCK_BANNERS);
  const [tutorials, setTutorials] = useState<Tutorial[]>(MOCK_TUTORIALS);
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);

  const findUserById = useCallback((id: string) => users.find(u => u.id === id), [users]);

  const updateUser = (updatedUser: User) => {
    setUsers(users.map(user => user.id === updatedUser.id ? updatedUser : user));
  };
  
  const addUser = (userData: { name: string; email: string; role: Role }) => {
    const newUser: User = {
      id: `user-${new Date().getTime()}`,
      name: userData.name,
      email: userData.email,
      role: userData.role,
      profilePictureUrl: `https://i.pravatar.cc/150?u=${userData.email}`, // Use email for a consistent placeholder avatar
      isActive: true,
      createdAt: new Date().toISOString(),
    };
    setUsers(prevUsers => [newUser, ...prevUsers]);
  };

  const updateLead = (updatedLead: Lead) => {
    setLeads(leads.map(lead => lead.id === updatedLead.id ? updatedLead : lead));
  };
  
  const addLead = (newLead: Lead) => {
    setLeads([newLead, ...leads]);
  };

  const updateBanner = (updatedBanner: Banner) => {
    setBanners(banners.map(banner => banner.id === updatedBanner.id ? updatedBanner : banner));
  };
  
  const deleteBanner = (bannerId: string) => {
    setBanners(banners.filter(banner => banner.id !== bannerId));
  };
  
  const addBanner = (newBanner: Banner) => {
    setBanners([newBanner, ...banners]);
  };

  const addTutorial = (newTutorial: Tutorial) => {
    setTutorials([newTutorial, ...tutorials]);
  };

  const addProduct = (newProduct: Product) => {
    setProducts([newProduct, ...products]);
  };

  const updateProduct = (updatedProduct: Product) => {
    setProducts(products.map(p => p.id === updatedProduct.id ? updatedProduct : p));
  };

  const deleteProduct = (productId: string) => {
    setProducts(products.filter(p => p.id !== productId));
  };


  return (
    <DataContext.Provider value={{ 
        users, leads, banners, tutorials, products,
        findUserById, updateUser, addUser, updateLead, addLead,
        updateBanner, deleteBanner, addBanner, addTutorial,
        addProduct, updateProduct, deleteProduct
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};