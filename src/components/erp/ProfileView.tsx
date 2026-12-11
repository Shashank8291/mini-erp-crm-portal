'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { authApi } from '@/lib/api-client';
import PageHeader from '@/components/ui/PageHeader';
import {
  UserIdCardIcon,
  RubberStampIcon,
  KeyMachinedIcon,
  CheckSealIcon,
  AlertBeaconIcon,
  FloppySaveIcon,
  ArrowBackTicketIcon,
  SpinnerGaugeIcon,
} from '@/components/icons/BespokeIcons';

export default function ProfileView() {
  const { user, updateUser } = useAuth();
  const router = useRouter();

  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [mobile, setMobile] = useState(user?.mobile || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ type: string; message: string } | null>(null);

  useEffect(() => {
    authApi
      .getMe()
      .then((res) => {
        if (res.data?.data) {
          const u = res.data.data;
          setName(u.name || '');
          setEmail(u.email || '');
          setMobile(u.mobile || '');
          updateUser(u);
        }
      })
      .catch(console.error);
  }, []);

  const showToast = (type: string, message: string) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 3000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (newPassword || confirmPassword) {
      if (!currentPassword) {
        showToast('error', 'Please enter your current password to authorize this security change');
        return;
      }
      if (newPassword !== confirmPassword) {
        showToast('error', 'New password and confirmation do not match');
        return;
      }
      if (newPassword.length < 6) {
        showToast('error', 'New password must contain at least 6 characters');
        return;
      }
    }

    try {
      setSaving(true);
      const res = await authApi.updateProfile({
        name,
        email,
        mobile,
        currentPassword: currentPassword || undefined,
        newPassword: newPassword || undefined,
      });

      const updatedUser = res.data.data;
      updateUser(updatedUser);
      showToast('success', 'Profile and account preferences updated successfully');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err: any) {
      showToast('error', err.response?.data?.message || 'Failed to update profile settings');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ maxWidth: 840 }}>
      {/* Toast Alert */}
      {toast && (
        <div className="toast-container">
          <div
            className="toast"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              background: toast.type === 'success' ? '#ECFDF5' : '#FEF2F2',
              border: `1px solid ${toast.type === 'success' ? '#A7F3D0' : '#FECACA'}`,
              color: toast.type === 'success' ? '#047857' : '#B91C1C',
            }}
          >
            {toast.type === 'success' ? (
              <CheckSealIcon size={16} />
            ) : (
              <AlertBeaconIcon size={16} />
            )}
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      <PageHeader
        title="Account Preferences"
        subtitle="Manage your profile identity, role permissions, and security credentials"
        breadcrumb="Account"
        actions={
          <button className="btn btn-secondary btn-sm" onClick={() => router.back()}>
            <ArrowBackTicketIcon size={15} /> Back to Workspace
          </button>
        }
      />

      {/* Profile Overview Card */}
      <div className="card">
        <div style={{ padding: '28px', display: 'flex', alignItems: 'center', gap: 22 }}>
          <div
            style={{
              width: 68,
              height: 68,
              borderRadius: '20px',
              background: 'var(--color-primary)',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: 'var(--font-display)',
              fontSize: '1.6rem',
              fontWeight: 700,
              boxShadow: '0 10px 24px rgba(64, 24, 157, 0.25)',
              flexShrink: 0,
            }}
          >
            {user?.name?.charAt(0).toUpperCase() || 'U'}
          </div>

          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <h2 style={{ fontSize: '1.3rem', fontWeight: 700, color: 'var(--color-text-primary)' }}>
                {user?.name || 'User Profile'}
              </h2>
              <span className="badge badge-wholesale">
                <RubberStampIcon size={13} /> {user?.role || 'Operator'}
              </span>
            </div>
            <div style={{ fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginTop: 4 }}>
              {user?.email}
            </div>
          </div>
        </div>
      </div>

      {/* Profile Form Card */}
      <form onSubmit={handleSubmit} className="card">
        <div className="card-header">
          <div>
            <h3 className="card-title">
              <UserIdCardIcon size={19} style={{ color: 'var(--color-primary)' }} /> Personal Profile
            </h3>
            <p className="card-description">
              Update your corporate identity and contact channels
            </p>
          </div>
        </div>

        <div className="card-body">
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Full Name *</label>
              <input
                type="text"
                className="form-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <label className="form-label">Email Address *</label>
              <input
                type="email"
                className="form-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Mobile Contact Number</label>
              <input
                type="text"
                className="form-input"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder="+91 98765 43210"
              />
            </div>
            <div className="form-group">
              <label className="form-label">Assigned Access Role</label>
              <input
                type="text"
                className="form-input"
                value={user?.role || ''}
                disabled
                style={{ background: 'var(--color-bg-muted)', cursor: 'not-allowed', color: 'var(--color-text-secondary)' }}
              />
            </div>
          </div>

          <div style={{ margin: '24px 0 16px', borderTop: '1px solid var(--color-border-subtle)', paddingTop: 22 }}>
            <h3 className="card-title" style={{ marginBottom: 4 }}>
              <KeyMachinedIcon size={19} style={{ color: 'var(--color-primary)' }} /> Change Security Password
            </h3>
            <p className="card-description" style={{ marginBottom: 16 }}>
              Leave blank if you do not wish to update your current password
            </p>

            <div className="form-group">
              <label className="form-label">Current Password</label>
              <input
                type="password"
                className="form-input"
                placeholder="Required only when altering password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">New Password</label>
                <input
                  type="password"
                  className="form-input"
                  placeholder="Minimum 6 characters"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Confirm New Password</label>
                <input
                  type="password"
                  className="form-input"
                  placeholder="Repeat new password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="card-header" style={{ justifyContent: 'flex-end', background: 'var(--color-bg-subtle)' }}>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={saving}
          >
            {saving ? (
              <>
                <SpinnerGaugeIcon size={16} className="spinner" style={{ border: 'none' }} />
                Saving Changes...
              </>
            ) : (
              <>
                <FloppySaveIcon size={16} /> Save Preferences
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
