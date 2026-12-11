'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import LogoIcon from '@/components/ui/LogoIcon';
import {
  BlueprintDeskIcon,
  RolodexBadgeIcon,
  CrateStampIcon,
  MechanicalLeverIcon,
  InvoiceClipboardIcon,
  PowerSwitchIcon,
} from '@/components/icons/BespokeIcons';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const { user, logout, hasRole } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const navItems = [
    {
      path: '/dashboard',
      icon: BlueprintDeskIcon,
      label: 'Dashboard',
      roles: ['Admin', 'Sales', 'Warehouse', 'Accounts'],
    },
    {
      path: '/customers',
      icon: RolodexBadgeIcon,
      label: 'Customers',
      roles: ['Admin', 'Sales', 'Accounts'],
    },
    {
      path: '/products',
      icon: CrateStampIcon,
      label: 'Products',
      roles: ['Admin', 'Sales', 'Warehouse', 'Accounts'],
    },
    {
      path: '/stock',
      icon: MechanicalLeverIcon,
      label: 'Stock Movements',
      roles: ['Admin', 'Warehouse'],
    },
    {
      path: '/orders',
      icon: InvoiceClipboardIcon,
      label: 'Sales Orders',
      roles: ['Admin', 'Sales', 'Accounts'],
    },
  ];

  return (
    <>
      <div
        className={`sidebar-backdrop-mobile ${isOpen ? 'open' : ''}`}
        onClick={() => onClose()}
      />

      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <LogoIcon size={36} inverted />
          <div className="sidebar-brand-name">
            NexusERP
            <span className="sidebar-brand-badge">Studio</span>
          </div>
        </div>

        <div className="sidebar-nav-container">
          <div className="sidebar-nav-label">Operations</div>
          <nav className="sidebar-nav-list">
            {navItems.map((item) => {
              if (!hasRole(...item.roles)) return null;
              const Icon = item.icon;
              const isActive =
                pathname === item.path || pathname?.startsWith(`${item.path}/`);
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`sidebar-link ${isActive ? 'active' : ''}`}
                  onClick={() => {
                    if (isOpen) onClose();
                  }}
                >
                  <span className="sidebar-link-icon">
                    <Icon size={20} />
                  </span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="sidebar-footer">
          <div
            className="sidebar-user-card"
            onClick={() => {
              router.push('/profile');
              if (isOpen) onClose();
            }}
            title="Account Preferences"
          >
            <div className="sidebar-user-avatar">
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div className="sidebar-user-details">
              <div className="sidebar-user-name">{user?.name || 'User'}</div>
              <div className="sidebar-user-role">{user?.role || 'Guest'}</div>
            </div>
            <button
              className="sidebar-logout-btn"
              onClick={(e) => {
                e.stopPropagation();
                handleLogout();
              }}
              title="Sign Out"
              aria-label="Logout"
            >
              <PowerSwitchIcon size={17} />
            </button>
          </div>
          <div className="sidebar-colophon">
            NexusERP Operations Suite • B2B Distribution Ledger
          </div>
        </div>
      </aside>
    </>
  );
}
