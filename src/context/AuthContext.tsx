import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

export type AccountRole = 'user' | 'reseller' | 'app_client' | 'academy_student' | 'admin';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: AccountRole;
  reseller_status?: 'none' | 'pending' | 'approved' | 'rejected';
  whatsapp: string;
  telegram: string;
  country: string;
  device: string;
  notes?: string;
  created_at: string;
}

export interface CatalogSettings {
  panel_availability: Record<string, 'in_stock' | 'limited' | 'out_of_stock'>;
  service_prices: Record<string, string>;
}

interface RegisterInput {
  name: string;
  email: string;
  password: string;
  role: Exclude<AccountRole, 'admin'>;
  whatsapp: string;
  telegram: string;
  country: string;
  device: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  token: string | null;
  loading: boolean;
  catalog: CatalogSettings;
  login: (email: string, password: string) => Promise<AuthUser>;
  register: (input: RegisterInput) => Promise<AuthUser>;
  logout: () => void;
  updateProfile: (updates: Partial<AuthUser>) => Promise<AuthUser>;
  refreshCatalog: () => Promise<void>;
  apiRequest: <T>(path: string, init?: RequestInit) => Promise<T>;
}

const DEFAULT_CATALOG: CatalogSettings = {
  panel_availability: {},
  service_prices: {},
};

const AuthContext = createContext<AuthContextValue | null>(null);
const TOKEN_KEY = 'fmt_auth_token';

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(() => {
    try {
      return localStorage.getItem(TOKEN_KEY);
    } catch {
      return null;
    }
  });
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState<boolean>(Boolean(token));
  const [catalog, setCatalog] = useState<CatalogSettings>(DEFAULT_CATALOG);

  const apiRequest = useCallback(
    async <T,>(path: string, init: RequestInit = {}): Promise<T> => {
      const headers = new Headers(init.headers || {});
      if (!headers.has('Content-Type') && init.body) {
        headers.set('Content-Type', 'application/json');
      }
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      const res = await fetch(path, { ...init, headers });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || `Request failed (${res.status})`);
      }
      return data as T;
    },
    [token]
  );

  const refreshCatalog = useCallback(async () => {
    try {
      const res = await fetch('/api/public/catalog');
      if (res.ok) {
        const data = (await res.json()) as CatalogSettings;
        setCatalog(data);
      }
    } catch {
      // ignore if offline
    }
  }, []);

  useEffect(() => {
    void refreshCatalog();
  }, [refreshCatalog]);

  useEffect(() => {
    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }
    let active = true;
    setLoading(true);
    apiRequest<{ user: AuthUser }>('/api/auth/me')
      .then((res) => {
        if (active) setUser(res.user);
      })
      .catch(() => {
        if (active) {
          setToken(null);
          setUser(null);
          try {
            localStorage.removeItem(TOKEN_KEY);
          } catch {
            // ignore
          }
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [token, apiRequest]);

  const persistSession = (nextToken: string, nextUser: AuthUser) => {
    setToken(nextToken);
    setUser(nextUser);
    try {
      localStorage.setItem(TOKEN_KEY, nextToken);
    } catch {
      // ignore
    }
  };

  const login = async (email: string, password: string): Promise<AuthUser> => {
    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || 'Login failed');
    persistSession(data.token, data.user);
    return data.user as AuthUser;
  };

  const register = async (input: RegisterInput): Promise<AuthUser> => {
    const res = await fetch('/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(input),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || 'Registration failed');
    persistSession(data.token, data.user);
    return data.user as AuthUser;
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    try {
      localStorage.removeItem(TOKEN_KEY);
    } catch {
      // ignore
    }
  };

  const updateProfile = async (updates: Partial<AuthUser>): Promise<AuthUser> => {
    const res = await apiRequest<{ user: AuthUser }>('/api/auth/me', {
      method: 'PATCH',
      body: JSON.stringify(updates),
    });
    setUser(res.user);
    return res.user;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        catalog,
        login,
        register,
        logout,
        updateProfile,
        refreshCatalog,
        apiRequest,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}

export function formatRoleLabel(role: string): string {
  switch (role) {
    case 'admin':
      return 'Admin';
    case 'reseller':
      return 'Reseller';
    case 'app_client':
      return 'App Brand Client';
    case 'academy_student':
      return 'Academy Student';
    case 'user':
    default:
      return 'Streaming User';
  }
}
