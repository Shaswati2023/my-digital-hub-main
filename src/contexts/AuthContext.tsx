import React, { createContext, useContext, useState, ReactNode } from 'react';

export type UserType = 'business' | 'individual' | null;

interface User {
  id: string;
  email: string;
  name: string;
  phone: string;
  type: UserType;
  kycVerified: boolean;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, userType: UserType) => void;
  logout: () => void;
  register: (userData: any) => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = (email: string, password: string, userType: UserType) => {
    // Mock login - in production, this would call an API
    setUser({
      id: '1',
      email,
      name: 'shaswati sahoo',
      phone: '+91 8260836891',
      type: userType || 'individual',
      kycVerified: true,
    });
  };

  const logout = () => {
    setUser(null);
  };

  const register = (userData: any) => {
    // Mock registration - in production, this would call an API
    console.log('Registering user:', userData);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        register,
        isAuthenticated: !!user,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
