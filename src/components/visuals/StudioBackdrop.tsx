'use client';

import React from 'react';

/**
 * Editorial studio backdrop inspired by the Pinterest reference:
 * Soft cool alabaster canvas (#F3F4FA) layered with faint angled
 * architectural ledger silhouettes, dot-matrix registration marks,
 * and subtle royal-violet depth tones.
 */
export const StudioBackdrop: React.FC = () => {
  return (
    <div className="studio-backdrop" aria-hidden="true">
      {/* Subtle angled ledger silhouettes matching the Jobie reference mood */}
      <div className="studio-watermark-layer">
        <div className="studio-ghost-card studio-ghost-1">
          <div className="ghost-header">
            <span className="ghost-line-sm" />
            <span className="ghost-badge" style={{ background: '#40189D' }} />
          </div>
          <div className="ghost-line-lg" />
          <div className="ghost-line-md" />
          <div className="ghost-pill" />
        </div>

        <div className="studio-ghost-card studio-ghost-2">
          <div className="ghost-header">
            <span className="ghost-line-sm" />
            <span className="ghost-badge" style={{ background: '#14B8A6' }} />
          </div>
          <div className="ghost-line-lg" />
          <div className="ghost-line-md" />
          <div className="ghost-pill" />
        </div>

        <div className="studio-ghost-card studio-ghost-3">
          <div className="ghost-header">
            <span className="ghost-line-sm" />
            <span className="ghost-badge" style={{ background: '#F59E0B' }} />
          </div>
          <div className="ghost-line-lg" />
          <div className="ghost-line-md" />
          <div className="ghost-pill" />
        </div>

        <div className="studio-ghost-card studio-ghost-4">
          <div className="ghost-header">
            <span className="ghost-line-sm" />
            <span className="ghost-badge" style={{ background: '#EC4899' }} />
          </div>
          <div className="ghost-line-lg" />
          <div className="ghost-line-md" />
          <div className="ghost-pill" />
        </div>
      </div>

      {/* Fine 5x5 registration dot-matrix marks */}
      <svg className="studio-dot-matrix studio-dot-top" width="84" height="84" viewBox="0 0 84 84" fill="none">
        {Array.from({ length: 25 }).map((_, idx) => {
          const row = Math.floor(idx / 5);
          const col = idx % 5;
          return <circle key={idx} cx={6 + col * 18} cy={6 + row * 18} r="2" fill="#40189D" fillOpacity="0.16" />;
        })}
      </svg>

      <svg className="studio-dot-matrix studio-dot-bottom" width="84" height="84" viewBox="0 0 84 84" fill="none">
        {Array.from({ length: 25 }).map((_, idx) => {
          const row = Math.floor(idx / 5);
          const col = idx % 5;
          return <circle key={idx} cx={6 + col * 18} cy={6 + row * 18} r="2" fill="#40189D" fillOpacity="0.12" />;
        })}
      </svg>
    </div>
  );
};

export default StudioBackdrop;
