import React, { useState, useRef } from 'react';
import { X, User, Mail, Lock, Phone, Camera, Loader2, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AuthModal() {
  const { authModalOpen, authModalMode, setAuthModalMode, closeAuthModal, login, register } = useAuth();
  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', phone: '', password: '', confirmPassword: '' });
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  if (!authModalOpen) return null;

  const isLogin = authModalMode === 'login';

  const resetForm = () => {
    setForm({ firstName: '', lastName: '', email: '', phone: '', password: '', confirmPassword: '' });
    setAvatarFile(null);
    setAvatarPreview(null);
    setError('');
  };

  const switchMode = (mode) => {
    setAuthModalMode(mode);
    resetForm();
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setAvatarFile(file);
    const reader = new FileReader();
    reader.onload = (ev) => setAvatarPreview(ev.target.result);
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (isLogin) {
      if (!form.email || !form.password) { setError('Please enter your email and password.'); return; }
    } else {
      if (!form.firstName || !form.lastName || !form.email || !form.password) { setError('Please complete all required fields.'); return; }
      if (form.password.length < 8) { setError('Password must be at least 8 characters.'); return; }
      if (form.password !== form.confirmPassword) { setError('Passwords do not match.'); return; }
    }

    setLoading(true);
    try {
      if (isLogin) {
        await login(form.email, form.password);
      } else {
        await register({
          first_name: form.firstName, last_name: form.lastName, email: form.email,
          phone: form.phone, password: form.password, avatar: avatarFile,
        });
      }
      resetForm();
    } catch (err) {
      if (err?.offline) {
        setError('Unable to reach the server. A live backend is required to sign in or create an account.');
      } else if (err?.detail) {
        setError('Incorrect email or password.');
      } else if (typeof err === 'object' && err !== null) {
        const firstError = Object.values(err).flat().find(v => typeof v === 'string');
        setError(firstError || err.message || 'Something went wrong. Please try again.');
      } else {
        setError('Something went wrong. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="position-fixed inset-0 bg-graphite/95 d-flex align-items-center justify-content-center p-4"
      style={{ top: 0, left: 0, right: 0, bottom: 0, zIndex: 1080, backdropFilter: 'blur(16px)' }}
      onClick={(e) => { if (e.target === e.currentTarget) closeAuthModal(); }}
    >
      <div className="bg-dark border border-secondary p-4 p-lg-5 w-100 animate-fade-in" style={{ maxWidth: '460px', maxHeight: '90vh', overflowY: 'auto' }}>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <span className="text-bronze me-2 font-display fs-3 d-inline-flex align-items-center">
            V<span className="text-offwhite font-display fs-6 tracking-widest uppercase ms-2">VÉLOCIA</span>
          </span>
          <button className="btn btn-link text-offwhite p-1" onClick={closeAuthModal} aria-label="Close">
            <X size={22} />
          </button>
        </div>

        <div className="d-flex border-bottom border-secondary mb-4">
          <button
            className={`btn btn-link text-decoration-none px-0 me-4 pb-2 ${isLogin ? 'text-bronze border-bottom border-bronze border-2' : 'text-muted'}`}
            style={{ borderRadius: 0 }}
            onClick={() => switchMode('login')}
          >
            Sign In
          </button>
          <button
            className={`btn btn-link text-decoration-none px-0 pb-2 ${!isLogin ? 'text-bronze border-bottom border-bronze border-2' : 'text-muted'}`}
            style={{ borderRadius: 0 }}
            onClick={() => switchMode('register')}
          >
            Create Account
          </button>
        </div>

        {error && (
          <div className="alert alert-danger bg-danger/20 text-danger border-danger mb-4 font-mono text-xs d-flex align-items-start gap-2">
            <AlertCircle size={16} className="flex-shrink-0 mt-1" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="text-center mb-4">
              <button
                type="button"
                className="btn p-0 border-0 rounded-circle position-relative"
                style={{ width: 84, height: 84, background: 'var(--velocia-graphite)', border: '2px dashed var(--velocia-border)' }}
                onClick={() => fileInputRef.current?.click()}
              >
                {avatarPreview ? (
                  <img src={avatarPreview} alt="Avatar preview" className="rounded-circle w-100 h-100" style={{ objectFit: 'cover' }} />
                ) : (
                  <Camera size={24} className="text-muted" />
                )}
              </button>
              <input ref={fileInputRef} type="file" accept="image/*" className="d-none" onChange={handleAvatarChange} />
              <div className="text-muted text-xs font-mono mt-2">Profile Photo (optional)</div>
            </div>
          )}

          {!isLogin && (
            <div className="row g-3 mb-3">
              <div className="col-md-6">
                <label className="form-label text-xs font-mono uppercase text-muted">First Name</label>
                <input type="text" className="form-control" value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} />
              </div>
              <div className="col-md-6">
                <label className="form-label text-xs font-mono uppercase text-muted">Last Name</label>
                <input type="text" className="form-control" value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} />
              </div>
            </div>
          )}

          <div className="mb-3">
            <label className="form-label text-xs font-mono uppercase text-muted d-flex align-items-center gap-2"><Mail size={12} /> Email Address</label>
            <input type="email" className="form-control" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>

          {!isLogin && (
            <div className="mb-3">
              <label className="form-label text-xs font-mono uppercase text-muted d-flex align-items-center gap-2"><Phone size={12} /> Phone (optional)</label>
              <input type="tel" className="form-control" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
            </div>
          )}

          <div className="mb-3">
            <label className="form-label text-xs font-mono uppercase text-muted d-flex align-items-center gap-2"><Lock size={12} /> Password</label>
            <input type="password" className="form-control" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
          </div>

          {!isLogin && (
            <div className="mb-4">
              <label className="form-label text-xs font-mono uppercase text-muted d-flex align-items-center gap-2"><Lock size={12} /> Confirm Password</label>
              <input type="password" className="form-control" value={form.confirmPassword} onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })} />
            </div>
          )}

          <button type="submit" disabled={loading} className="btn btn-bronze w-100 py-3 d-flex align-items-center justify-content-center gap-2 mt-2">
            {loading ? <Loader2 size={18} className="spin" /> : <User size={18} />}
            <span>{loading ? 'Please wait…' : isLogin ? 'Sign In' : 'Create Account'}</span>
          </button>

          <p className="text-muted text-xs text-center mt-3 mb-0">
            {isLogin ? "Don't have an account? " : 'Already have an account? '}
            <button type="button" className="btn btn-link text-bronze p-0 text-xs text-decoration-none" onClick={() => switchMode(isLogin ? 'register' : 'login')}>
              {isLogin ? 'Create one' : 'Sign in'}
            </button>
          </p>
        </form>
      </div>
    </div>
  );
}
