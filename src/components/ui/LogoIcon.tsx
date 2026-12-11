interface LogoIconProps {
  size?: number;
  className?: string;
  inverted?: boolean;
}

/**
 * Tactile circular crest inspired by the clean typographic stamp in the Jobie reference.
 */
export default function LogoIcon({ size = 34, className = '', inverted = false }: LogoIconProps) {
  const bg = inverted ? '#FFFFFF' : '#40189D';
  const fg = inverted ? '#40189D' : '#FFFFFF';
  const accent = inverted ? '#C8B8FA' : '#A78BFA';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <circle cx="20" cy="20" r="20" fill={bg} />
      <path
        d="M13 27V13H17.2L22.8 21.2V13H27V27H22.8L17.2 18.8V27H13Z"
        fill={fg}
      />
      <circle cx="29.5" cy="10.5" r="2.5" fill={accent} />
    </svg>
  );
}
