import React, { useState, useRef } from 'react';
import { X, Camera, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function ProfileModal({ onClose }) {
  const { user, updateProfile } = useAuth();
  const [form, setForm] = useState({ firstName: user?.first_name || '', lastName: user?.last_name || '', phone: user?.phone || '' });
  const [avatarFile, setAvatarFile] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState(user?.avatar || null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);
  const fileInputRef = useRef(null);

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
    setSaved(false);
    setLoading(true);
    try {
      await updateProfile({
        first_name: form.firstName, last_name: form.lastName, phone: form.phone,
        ...(avatarFile ? { avatar: avatarFile } : {}),
      });
      setSaved(true);
    } catch (err) {
      if (err?.offline) setError('Unable to reach the server. Please check your connection and try again.');
      else setError(err?.message || 'Unable to update your profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="position-fixed inset-0 bg-graphite/95 d-flex align-items-center justify-content-center p-4"
      style={{ top: 0, left: 0, right: 0, bottom: 0, zIndex: 1080, backdropFilter: 'blur(16px)' }}
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="bg-dark border border-secondary p-4 p-lg-5 w-100 animate-fade-in" style={{ maxWidth: '440px', maxHeight: '90vh', overflowY: 'auto' }}>
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h4 className="font-display fw-bold text-offwhite m-0">My Profile</h4>
          <button className="btn btn-link text-offwhite p-1" onClick={onClose} aria-label="Close">
            <X size={22} />
          </button>
        </div>

        {error && (
          <div className="alert alert-danger bg-danger/20 text-danger border-danger mb-4 font-mono text-xs d-flex align-items-start gap-2">
            <AlertCircle size={16} className="flex-shrink-0 mt-1" />
            <span>{error}</span>
          </div>
        )}
        {saved && (
          <div className="alert alert-success bg-success/20 text-success border-success mb-4 font-mono text-xs d-flex align-items-center gap-2">
            <CheckCircle2 size={16} />
            <span>Profile updated successfully.</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="text-center mb-4">
            <button
              type="button"
              className="btn p-0 border-0 rounded-circle position-relative"
              style={{ width: 96, height: 96, background: 'var(--velocia-graphite)', border: '2px dashed var(--velocia-border)' }}
              onClick={() => fileInputRef.current?.click()}
            >
              {avatarPreview ? (
                <img src={avatarPreview} alt="Avatar preview" className="rounded-circle w-100 h-100" style={{ objectFit: 'cover' }} />
              ) : (
                <Camera size={26} className="text-muted" />
              )}
            </button>
            <input ref={fileInputRef} type="file" accept="image/*" className="d-none" onChange={handleAvatarChange} />
            <div className="text-muted text-xs font-mono mt-2">Click to change photo</div>
          </div>

          <div className="mb-3">
            <label className="form-label text-xs font-mono uppercase text-muted">Email Address</label>
            <input type="email" className="form-control" value={user?.email || ''} disabled style={{ opacity: 0.6 }} />
          </div>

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

          <div className="mb-4">
            <label className="form-label text-xs font-mono uppercase text-muted">Phone</label>
            <input type="tel" className="form-control" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
          </div>

          <button type="submit" disabled={loading} className="btn btn-bronze w-100 py-3 d-flex align-items-center justify-content-center gap-2">
            {loading ? <Loader2 size={18} className="spin" /> : null}
            <span>{loading ? 'Saving…' : 'Save Changes'}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
