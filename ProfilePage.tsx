import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, mockJobSeekers, mockEmployers } from '../data/mockData';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, role: 'jobseeker' | 'employer' | 'admin') => boolean;
  logout: () => void;
  register: (userData: any) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    // Check if user is stored in localStorage
    const storedUser = localStorage.getItem('workmatch_user');
    return storedUser ? JSON.parse(storedUser) : null;
  });

  const login = (email: string, password: string, role: 'jobseeker' | 'employer' | 'admin'): boolean => {
    // Mock authentication - in production, this would call an API
    
    // Admin login
    if (role === 'admin' && email === 'admin@workmatch.com' && password === 'admin123') {
      const adminUser: User = {
        id: 'admin1',
        email: 'admin@workmatch.com',
        name: 'Admin User',
        role: 'admin'
      };
      setUser(adminUser);
      localStorage.setItem('workmatch_user', JSON.stringify(adminUser));
      return true;
    }

    // Job seeker login
    if (role === 'jobseeker') {
      const jobSeeker = mockJobSeekers.find(js => js.email === email);
      if (jobSeeker) {
        setUser(jobSeeker);
        localStorage.setItem('workmatch_user', JSON.stringify(jobSeeker));
        return true;
      }
    }

    // Employer login
    if (role === 'employer') {
      const employer = mockEmployers.find(emp => emp.email === email);
      if (employer) {
        setUser(employer);
        localStorage.setItem('workmatch_user', JSON.stringify(employer));
        return true;
      }
    }

    return false;
  };

  const register = (userData: any): boolean => {
    // Mock registration - in production, this would call an API
    const newUser: User = {
      id: `${userData.role}_${Date.now()}`,
      ...userData
    };
    setUser(newUser);
    localStorage.setItem('workmatch_user', JSON.stringify(newUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('workmatch_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
