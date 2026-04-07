import React, { createContext, useContext, useState } from 'react';
import { Role } from './types';

interface AuthContextType {
  role: Role;
  setRole: (role: Role) => void;
  user: { name: string; email: string; avatar: string };
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<Role>('admin');
  const user = {
    name: 'Pratham Admin',
    email: 'iampratham69@gmail.com',
    avatar: 'https://i.pravatar.cc/150?u=admin'
  };

  return (
    <AuthContext.Provider value={{ role, setRole, user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
