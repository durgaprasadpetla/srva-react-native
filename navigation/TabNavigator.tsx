import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useAuth } from '../context/AuthContext';
import { getNavLinksForRole } from '../constants';
import { Role } from '../types';

// Import screens
import HomeScreen from '../screens/Home';
import LeadsScreen from '../screens/Leads';
import ProductsScreen from '../screens/Products';
import UsersScreen from '../screens/Users';
import BannersScreen from '../screens/Banners';
import TrainingsScreen from '../screens/Trainings';
import ProfileScreen from '../screens/Profile';

const Tab = createBottomTabNavigator();

// Map screen names to components
const screenComponents: { [key: string]: React.ComponentType<any> } = {
  Home: HomeScreen,
  Leads: LeadsScreen,
  Products: ProductsScreen,
  Users: UsersScreen,
  Banners: BannersScreen,
  Trainings: TrainingsScreen,
  Profile: ProfileScreen,
};

const TabNavigator = () => {
  const { user } = useAuth();
  
  if (!user) {
    return null; // Should be handled by AppNavigator, but as a safeguard
  }
  
  const navLinks = getNavLinksForRole(user.role as Role);

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: {
          backgroundColor: '#0d224e',
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
        tabBarActiveTintColor: '#00afe3',
        tabBarInactiveTintColor: '#6b7280',
        tabBarStyle: {
          backgroundColor: '#ffffff',
          borderTopWidth: 1,
          borderTopColor: '#e5e7eb',
        },
      })}
    >
      {navLinks.map((link) => {
        const ScreenComponent = screenComponents[link.name];
        if (!ScreenComponent) return null;

        return (
          <Tab.Screen
            key={link.name}
            name={link.name}
            component={ScreenComponent}
            options={{
              tabBarIcon: ({ color, size }) => {
                const IconComponent = link.icon;
                return <IconComponent />; // React Native SVG components don't need color/size props here as they're hardcoded
              },
            }}
          />
        );
      })}
    </Tab.Navigator>
  );
};

export default TabNavigator;
