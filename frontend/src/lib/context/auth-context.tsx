'use client';

import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from 'react';
import type { AuthUserResponseDto } from '@/lib/types/admin';
import { getCurrentUser, login as apiLogin, logout as apiLogout, ApiError } from '@/lib/api/admin';
import { getAuthToken, removeAuthToken } from '@/lib/api/admin/config';

interface AuthState {
  user: AuthUserResponseDto | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [state, setState] = useState<AuthState>({
    user: null,
    isLoading: true,
    isAuthenticated: false,
  });

  const checkAuth = useCallback(async () => {
    const token = getAuthToken();
    if (!token) {
      setState({
        user: null,
        isLoading: false,
        isAuthenticated: false,
      });
      return;
    }

    try {
      const user = await getCurrentUser();
      setState({
        user,
        isLoading: false,
        isAuthenticated: true,
      });
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        removeAuthToken();
      }
      setState({
        user: null,
        isLoading: false,
        isAuthenticated: false,
      });
    }
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    setState((prev) => ({ ...prev, isLoading: true }));
    try {
      await apiLogin({ email, password });
      // After login, fetch current user
      const user = await getCurrentUser();
      setState({
        user,
        isLoading: false,
        isAuthenticated: true,
      });
    } catch (error) {
      setState({
        user: null,
        isLoading: false,
        isAuthenticated: false,
      });
      throw error;
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      await apiLogout();
    } finally {
      setState({
        user: null,
        isLoading: false,
        isAuthenticated: false,
      });
    }
  }, []);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  return (
    <AuthContext.Provider
      value={{
        ...state,
        login,
        logout,
        checkAuth,
      }}
    >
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

/**
 * Check if user has required role level
 * Role hierarchy: SUPER_ADMIN (3) > ADMIN (2) > EDITOR (1)
 */
export function hasRoleLevel(user: AuthUserResponseDto | null, minLevel: number): boolean {
  if (!user || !user.role) return false;
  // Map role names to levels
  const roleLevels: Record<string, number> = {
    'SUPER_ADMIN': 3,
    'ADMIN': 2,
    'EDITOR': 1,
  };
  const userLevel = roleLevels[user.role.name] || 0;
  return userLevel >= minLevel;
}

/**
 * Check if user has specific role
 */
export function hasRole(user: AuthUserResponseDto | null, roleName: string): boolean {
  if (!user || !user.role) return false;
  return user.role.name.toLowerCase() === roleName.toLowerCase();
}
