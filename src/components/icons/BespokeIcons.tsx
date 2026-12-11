'use client';

import React from 'react';

export interface BespokeIconProps {
  size?: number;
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Custom real-world inspired SVG icon set.
 * Designed around physical tools, architectural drafting instruments,
 * brass fasteners, stamps, and mechanical switches with consistent
 * 1.75px stroke geometry and subtle duotone fill depth.
 */

export const BlueprintDeskIcon: React.FC<BespokeIconProps> = ({ size = 20, className = '', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
    <rect x="3" y="3" width="8" height="9" rx="1.8" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.75" />
    <rect x="13" y="3" width="8" height="5" rx="1.5" stroke="currentColor" strokeWidth="1.75" />
    <rect x="13" y="10" width="8" height="11" rx="1.8" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.75" />
    <rect x="3" y="14" width="8" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.75" />
    <circle cx="7" cy="7.5" r="1" fill="currentColor" />
    <path d="M15.5 14H18.5M15.5 17H17.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

export const RolodexBadgeIcon: React.FC<BespokeIconProps> = ({ size = 20, className = '', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
    <rect x="3" y="5" width="18" height="15" rx="2.5" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.75" />
    <path d="M7 3V6M17 3V6" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" />
    <circle cx="9.5" cy="11.5" r="2.1" stroke="currentColor" strokeWidth="1.65" />
    <path d="M6.2 16.8C6.6 15.1 7.9 14.3 9.5 14.3C11.1 14.3 12.4 15.1 12.8 16.8" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" />
    <path d="M14.5 11H18M14.5 14.5H17.2" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" />
  </svg>
);

export const CrateStampIcon: React.FC<BespokeIconProps> = ({ size = 20, className = '', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
    <path d="M12 2.5L20 7V17L12 21.5L4 17V7L12 2.5Z" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
    <path d="M4 7L12 11.5L20 7" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
    <path d="M12 11.5V21.5" stroke="currentColor" strokeWidth="1.75" />
    <path d="M8 4.75L16 9.25" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" />
    <rect x="14.5" y="13.5" width="3" height="2" rx="0.5" fill="currentColor" />
  </svg>
);

export const MechanicalLeverIcon: React.FC<BespokeIconProps> = ({ size = 20, className = '', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
    <rect x="3" y="4" width="18" height="6.5" rx="3.25" fill="currentColor" fillOpacity="0.13" stroke="currentColor" strokeWidth="1.75" />
    <circle cx="17.2" cy="7.25" r="1.75" fill="currentColor" />
    <rect x="3" y="13.5" width="18" height="6.5" rx="3.25" stroke="currentColor" strokeWidth="1.75" />
    <circle cx="6.8" cy="16.75" r="1.75" fill="currentColor" />
    <path d="M7 7.25H12.5M11.5 16.75H17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export const InvoiceClipboardIcon: React.FC<BespokeIconProps> = ({ size = 20, className = '', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
    <rect x="5" y="4.5" width="14" height="17" rx="2.2" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.75" />
    <rect x="8.5" y="2.5" width="7" height="3.5" rx="1.2" fill="currentColor" fillOpacity="0.25" stroke="currentColor" strokeWidth="1.6" />
    <path d="M8.5 10.5H15.5M8.5 14H15.5M8.5 17.5H12.5" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" />
    <circle cx="15.8" cy="17.5" r="1.1" fill="currentColor" />
  </svg>
);

export const WaxEnvelopeIcon: React.FC<BespokeIconProps> = ({ size = 20, className = '', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="2.5" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.75" />
    <path d="M3.8 6.5L12 12.8L20.2 6.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="12" cy="12.8" r="1.4" fill="currentColor" />
  </svg>
);

export const BrassPadlockIcon: React.FC<BespokeIconProps> = ({ size = 20, className = '', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
    <rect x="4.5" y="10.5" width="15" height="10.5" rx="2.5" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.75" />
    <path d="M8 10.5V7.5C8 5.29 9.79 3.5 12 3.5C14.21 3.5 16 5.29 16 7.5V10.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    <circle cx="12" cy="15.2" r="1.3" fill="currentColor" />
    <path d="M12 16.5V18" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
  </svg>
);

export const RubberStampIcon: React.FC<BespokeIconProps> = ({ size = 20, className = '', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
    <path d="M10 10V6.5C10 4.8 8.8 3.5 12 3.5C15.2 3.5 14 4.8 14 6.5V10" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    <path d="M5.5 14C5.5 12 7 10.5 9 10.5H15C17 10.5 18.5 12 18.5 14V16.5H5.5V14Z" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
    <path d="M4 19.5H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const AlertBeaconIcon: React.FC<BespokeIconProps> = ({ size = 20, className = '', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
    <path d="M12 3.5L21 19.5H3L12 3.5Z" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
    <path d="M12 9.5V14" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
    <circle cx="12" cy="16.8" r="1" fill="currentColor" />
  </svg>
);

export const LoupeMagnifierIcon: React.FC<BespokeIconProps> = ({ size = 20, className = '', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
    <circle cx="10.5" cy="10.5" r="6.5" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1.75" />
    <path d="M8.5 8.5C9.2 7.8 10.2 7.5 11.2 7.7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M15.4 15.4L20.2 20.2" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
  </svg>
);

export const PowerSwitchIcon: React.FC<BespokeIconProps> = ({ size = 20, className = '', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
    <path d="M14 4H7.5C5.8 4 4.5 5.3 4.5 7V17C4.5 18.7 5.8 20 7.5 20H14" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    <path d="M10.5 12H20M20 12L17 9M20 12L17 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const UserIdCardIcon: React.FC<BespokeIconProps> = ({ size = 20, className = '', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
    <circle cx="12" cy="8.5" r="3.5" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.75" />
    <path d="M5 19.5C5.6 15.8 8.4 14 12 14C15.6 14 18.4 15.8 19 19.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
  </svg>
);

export const CheckSealIcon: React.FC<BespokeIconProps> = ({ size = 20, className = '', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
    <circle cx="12" cy="12" r="8.5" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.75" />
    <path d="M8.5 12.2L11 14.7L15.8 9.6" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const EyeApertureIcon: React.FC<BespokeIconProps> = ({ size = 20, className = '', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
    <path d="M2.5 12C4.8 7.6 8.2 5.5 12 5.5C15.8 5.5 19.2 7.6 21.5 12C19.2 16.4 15.8 18.5 12 18.5C8.2 18.5 4.8 16.4 2.5 12Z" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
    <circle cx="12" cy="12" r="2.75" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.75" />
  </svg>
);

export const FountainPenIcon: React.FC<BespokeIconProps> = ({ size = 20, className = '', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
    <path d="M4 20L8.5 19L19.2 8.3C20 7.5 20 6.2 19.2 5.4L18.6 4.8C17.8 4 16.5 4 15.7 4.8L5 15.5L4 20Z" fill="currentColor" fillOpacity="0.13" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
    <path d="M13.8 6.7L17.3 10.2" stroke="currentColor" strokeWidth="1.65" />
  </svg>
);

export const PlusCrosshairIcon: React.FC<BespokeIconProps> = ({ size = 20, className = '', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
    <path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const CloseCrossIcon: React.FC<BespokeIconProps> = ({ size = 20, className = '', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
    <path d="M6.5 6.5L17.5 17.5M17.5 6.5L6.5 17.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const ChevronEdgeIcon: React.FC<BespokeIconProps> = ({ size = 20, className = '', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
    <path d="M9.5 6.5L15 12L9.5 17.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ArrowTicketIcon: React.FC<BespokeIconProps> = ({ size = 20, className = '', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
    <path d="M4.5 12H19.5M19.5 12L14 6.5M19.5 12L14 17.5" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ArrowBackTicketIcon: React.FC<BespokeIconProps> = ({ size = 20, className = '', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
    <path d="M19.5 12H4.5M4.5 12L10 6.5M4.5 12L10 17.5" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const CalendarDeskFlipIcon: React.FC<BespokeIconProps> = ({ size = 20, className = '', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
    <rect x="3.5" y="5" width="17" height="15.5" rx="2.2" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1.75" />
    <path d="M3.5 9.5H20.5M8 3V6.5M16 3V6.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    <rect x="7.5" y="12.5" width="3" height="2.5" rx="0.6" fill="currentColor" />
  </svg>
);

export const WarehousePinIcon: React.FC<BespokeIconProps> = ({ size = 20, className = '', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
    <path d="M12 21C12 21 18.5 15.2 18.5 10C18.5 6.4 15.6 3.5 12 3.5C8.4 3.5 5.5 6.4 5.5 10C5.5 15.2 12 21 12 21Z" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
    <circle cx="12" cy="10" r="2.2" fill="currentColor" />
  </svg>
);

export const PriceTagIcon: React.FC<BespokeIconProps> = ({ size = 20, className = '', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
    <path d="M4 11.5V5.5C4 4.7 4.7 4 5.5 4H11.5L20 12.5L12.5 20L4 11.5Z" fill="currentColor" fillOpacity="0.13" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
    <circle cx="8.2" cy="8.2" r="1.3" fill="currentColor" />
  </svg>
);

export const HandsetIcon: React.FC<BespokeIconProps> = ({ size = 20, className = '', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
    <path d="M6.5 4.5H9.5L11 8.5L9 10.2C10.1 12.4 11.6 13.9 13.8 15L15.5 13L19.5 14.5V17.5C19.5 18.6 18.6 19.5 17.5 19.5C10.3 19.1 4.9 13.7 4.5 6.5C4.5 5.4 5.4 4.5 6.5 4.5Z" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
  </svg>
);

export const CompanyBuildingIcon: React.FC<BespokeIconProps> = ({ size = 20, className = '', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
    <rect x="4" y="3.5" width="11" height="17" rx="1.5" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.75" />
    <path d="M15 9.5H19.5C19.8 9.5 20 9.7 20 10V20.5H15" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
    <path d="M7.5 7.5H11.5M7.5 11H11.5M7.5 14.5H11.5M2.5 20.5H21.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

export const ClockChronometerIcon: React.FC<BespokeIconProps> = ({ size = 20, className = '', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
    <circle cx="12" cy="13" r="7.5" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.75" />
    <path d="M12 9V13L14.8 14.6M9.5 3.5H14.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const DispatchInIcon: React.FC<BespokeIconProps> = ({ size = 20, className = '', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
    <path d="M17 7L7 17M7 17H14.5M7 17V9.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const DispatchOutIcon: React.FC<BespokeIconProps> = ({ size = 20, className = '', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
    <path d="M7 17L17 7M17 7H9.5M17 7V14.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ArchiveSealIcon: React.FC<BespokeIconProps> = ({ size = 20, className = '', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
    <path d="M6 3.5H14.5L18.5 7.5V20.5H6V3.5Z" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
    <path d="M14 3.5V8H18.5" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
    <path d="M9 12.5H15M9 16H13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

export const NoteDossierIcon: React.FC<BespokeIconProps> = ({ size = 20, className = '', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
    <path d="M4.5 5.5H19.5V16.5H9L4.5 20V5.5Z" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
    <path d="M8.5 9.5H15.5M8.5 12.8H13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

export const SendDispatchIcon: React.FC<BespokeIconProps> = ({ size = 20, className = '', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
    <path d="M20.5 4.5L3.5 11.2L10 13.8L12.6 20.5L20.5 4.5Z" fill="currentColor" fillOpacity="0.15" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
    <path d="M10 13.8L20.5 4.5" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" />
  </svg>
);

export const TrashCanisterIcon: React.FC<BespokeIconProps> = ({ size = 20, className = '', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
    <path d="M4.5 7H19.5M9.5 4H14.5M7 7L8 19.5H16L17 7" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M10.5 11V16M13.5 11V16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
);

export const KeyMachinedIcon: React.FC<BespokeIconProps> = ({ size = 20, className = '', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
    <circle cx="8" cy="14" r="4" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.75" />
    <path d="M11 11.2L19.5 4.5M19.5 4.5L20.5 7.5M16.5 6.8L18 9" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const FloppySaveIcon: React.FC<BespokeIconProps> = ({ size = 20, className = '', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
    <path d="M4.5 4.5H16.5L19.5 7.5V19.5H4.5V4.5Z" fill="currentColor" fillOpacity="0.12" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
    <rect x="8" y="4.5" width="6.5" height="4.5" stroke="currentColor" strokeWidth="1.6" />
    <rect x="7.5" y="13" width="9" height="6.5" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);

export const MenuHamburgerIcon: React.FC<BespokeIconProps> = ({ size = 20, className = '', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
    <path d="M4 7H20M4 12H16M4 17H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const ShoppingCrateIcon: React.FC<BespokeIconProps> = ({ size = 20, className = '', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
    <path d="M5 8.5H19L18 19.5H6L5 8.5Z" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" />
    <path d="M9 8.5V6.5C9 4.8 10.3 3.5 12 3.5C13.7 3.5 15 4.8 15 6.5V8.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
  </svg>
);

export const SpinnerGaugeIcon: React.FC<BespokeIconProps> = ({ size = 16, className = '', style }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={style} aria-hidden="true">
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2.5" />
    <path d="M12 3C16.97 3 21 7.03 21 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);
