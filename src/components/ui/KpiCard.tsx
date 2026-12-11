'use client';

import React from 'react';
import type { BespokeIconProps } from '@/components/icons/BespokeIcons';

interface KpiCardProps {
  label: string;
  value: string | number;
  icon: React.ComponentType<BespokeIconProps>;
  tint?: 'indigo' | 'blue' | 'emerald' | 'amber' | 'sky' | 'rose';
  subtext?: string;
  badgeText?: string;
  badgeType?: 'positive' | 'negative' | 'neutral';
  featured?: boolean;
  onClick?: () => void;
}

export const KpiCard: React.FC<KpiCardProps> = ({
  label,
  value,
  icon: Icon,
  tint = 'indigo',
  subtext,
  badgeText,
  badgeType = 'neutral',
  featured = false,
  onClick,
}) => {
  return (
    <div
      className={`kpi-card ${featured ? 'kpi-card-featured' : ''} ${onClick ? 'clickable' : ''}`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={(e) => {
        if (onClick && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          onClick();
        }
      }}
    >
      <div className="kpi-card-header">
        <span className="kpi-label">{label}</span>
        <div className={`kpi-icon-container kpi-icon-${tint}`}>
          <Icon size={21} />
        </div>
      </div>

      <div className="kpi-value">{value}</div>

      {(subtext || badgeText) && (
        <div className="kpi-footer">
          {badgeText && (
            <span className={`kpi-badge ${badgeType}`}>
              {badgeText}
            </span>
          )}
          {subtext && <span className="kpi-subtext">{subtext}</span>}
        </div>
      )}
    </div>
  );
};

export default KpiCard;
