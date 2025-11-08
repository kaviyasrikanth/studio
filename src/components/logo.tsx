import type { SVGProps } from 'react';

const Logo = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 200 50"
    width="120"
    height="30"
    role="img"
    aria-label="ParkWise Logo"
    {...props}
  >
    <defs>
      <linearGradient id="logo-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" style={{ stopColor: 'hsl(var(--primary))' }} />
        <stop offset="100%" style={{ stopColor: 'hsl(var(--accent))' }} />
      </linearGradient>
    </defs>
    <path
      d="M25,5 C14,5 5,14 5,25 C5,40 25,45 25,45 C25,45 45,40 45,25 C45,14 36,5 25,5 Z M25,32 C21.1,32 18,28.9 18,25 C18,21.1 21.1,18 25,18 C28.9,18 32,21.1 32,25 C32,28.9 28.9,32 25,32 Z"
      fill="url(#logo-gradient)"
    />
    <text
      x="55"
      y="35"
      fontFamily="Inter, sans-serif"
      fontSize="30"
      fontWeight="bold"
      fill="hsl(var(--foreground))"
    >
      ParkWise
    </text>
  </svg>
);

export default Logo;
