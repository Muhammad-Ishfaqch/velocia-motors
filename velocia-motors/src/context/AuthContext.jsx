import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import api, { tokenStore } from '../api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState('login');
  const [pendingAction, setPendingAction] = useState(null);

  const loadMe = useCallback(async () => {
    if (!tokenStore.getAccess()) { setUser(null); setInitializing(false); return; }
    try {
      const res = await api.auth.me();
      setUser(res.data);
    } catch (err) {
      if (!err?.offline) {
        // Access token genuinely invalid/expired — clear the stale session.
        tokenStore.clear();
        setUser(null);
      }
      // If offline, keep whatever tokens we have; don't punish the user
      // for a network blip they didn't cause.
    } finally {
      setInitializing(false);
    }
  }, []);

  useEffect(() => { loadMe(); }, [loadMe]);

  const login = async (email, password) => {
    const res = await api.auth.login(email, password); // {access, refresh} — SimpleJWT's default shape, not our envelope
    tokenStore.set(res.access, res.refresh);
    const me = await api.auth.me();
    setUser(me.data);
    setAuthModalOpen(false);
    if (pendingAction) { const fn = pendingAction; setPendingAction(null); fn(); }
    return me.data;
  };

  const register = async (payload) => {
    const res = await api.auth.register(payload); // our custom envelope: {success, data:{user,access,refresh}, message}
    tokenStore.set(res.data.access, res.data.refresh);
    setUser(res.data.user);
    setAuthModalOpen(false);
    if (pendingAction) { const fn = pendingAction; setPendingAction(null); fn(); }
    return res.data.user;
  };

  const logout = async () => {
    try { await api.auth.logout(tokenStore.getRefresh()); } catch (err) { /* best-effort server-side invalidation */ }
    tokenStore.clear();
    setUser(null);
  };

  const updateProfile = async (payload) => {
    const res = await api.auth.updateProfile(payload);
    setUser(res.data);
    return res.data;
  };

  /**
   * Gate an action behind authentication. If already signed in, runs the
   * action immediately. If not, opens the login/signup modal and queues the
   * action to run automatically the moment the user successfully
   * authenticates — no need for the user to re-click after signing in.
   */
  const requireAuth = (action, mode = 'login') => {
    if (user) { action(); return; }
    setPendingAction(() => action);
    setAuthModalMode(mode);
    setAuthModalOpen(true);
  };

  return (
    <AuthContext.Provider value={{
      user, isAuthenticated: !!user, initializing, login, register, logout, updateProfile,
      requireAuth, authModalOpen, authModalMode, setAuthModalMode,
      openAuthModal: (mode = 'login') => { setAuthModalMode(mode); setAuthModalOpen(true); },
      closeAuthModal: () => { setAuthModalOpen(false); setPendingAction(null); },
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}
