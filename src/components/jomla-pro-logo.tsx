
import type { SVGProps } from 'react';

export function JomlaProLogo({ siteName = "JomlaPro", ...props }: SVGProps<SVGSVGElement> & { siteName?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 160 40"
      width="160"
      height="40"
      aria-label="JomlaPro Logo"
      {...props}
    >
      <defs>
        <clipPath id="clip-path">
          <path d="M0 0h160v40H0z" />
        </clipPath>
      </defs>
      <g clipPath="url(#clip-path)">
        <text
          x="40"
          y="29"
          style={{
            fill: 'hsl(var(--foreground))',
            fontFamily: 'Tajawal, sans-serif',
            fontSize: '24px',
            fontWeight: 700,
          }}
        >
          {siteName}
        </text>
        <path
          d="M20 2.5a17.5 17.5 0 1 0 17.5 17.5A17.5 17.5 0 0 0 20 2.5Zm0 31.5a14 14 0 1 1 14-14 14 14 0 0 1-14 14Z"
          style={{
            fill: 'hsl(var(--primary))',
          }}
        />
        <path
          d="M22.8 13.9h-5.6v-2.8a1.4 1.4 0 0 0-2.8 0v2.8h-2.8a1.4 1.4 0 0 0 0 2.8h2.8v5.6a1.4 1.4 0 0 0 2.8 0v-5.6h5.6a1.4 1.4 0 0 0 0-2.8Z"
          style={{
            fill: 'hsl(var(--accent))',
          }}
        />
      </g>
    </svg>
  );
}
