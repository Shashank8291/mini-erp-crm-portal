'use client';

import React from 'react';
import Link from 'next/link';
import { ChevronEdgeIcon } from '@/components/icons/BespokeIcons';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  breadcrumb?: string;
  actions?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  subtitle,
  breadcrumb,
  actions,
}) => {
  return (
    <div className="page-header">
      <div>
        <div className="breadcrumbs">
          <Link href="/dashboard">Workspace</Link>
          <ChevronEdgeIcon size={13} className="breadcrumb-separator" />
          <span>{breadcrumb || title}</span>
        </div>
        <h1 className="page-title">{title}</h1>
        {subtitle && <p className="page-subtitle">{subtitle}</p>}
      </div>

      {actions && <div className="header-actions">{actions}</div>}
    </div>
  );
};

export default PageHeader;
