import React, { createContext, useState, useContext, ReactNode } from 'react';

interface User {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  dateOfBirth: string;
  joiningDate: string;
  experience: string;
  role: string;
  stats: {
    tasksCompleted: number;
    hoursLogged: number;
    rating: number;
    safetyScore: number;
  };
}

interface AuthContextProps {
  isAuthenticated: boolean;
  user: User | null;
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const demoUser: User = {
  id: 'DRV-2024-001',
  name: 'Rajesh Kumar',
  phone: '+91 98765 43210',
  email: 'rajesh.kumar@farmcompany.com',
  address: 'Village Kashipur, Tehsil Loni, District Ghaziabad, UP - 201102',
  dateOfBirth: '1985-05-15',
  joiningDate: '2020-03-01',
  experience: '12 years',
  role: 'Senior Tractor Operator',
  stats: {
    tasksCompleted: 342,
    hoursLogged: 2845,
    rating: 4.8,
    safetyScore: 98,
  },
};

const AuthContext = createContext<AuthContextProps | undefined>(undefined);


// DEBUG: Force authentication for UI debugging
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(true); // force logged in
  const [user, setUser] = useState<User | null>(demoUser); // force demo user

  const login = async (username: string, password: string) => {
    if (username === 'driver' && password === 'farm2024') {
      setUser(demoUser);
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
