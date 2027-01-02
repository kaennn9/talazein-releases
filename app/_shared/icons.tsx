import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function Svg({ size = 24, children, ...rest }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      {children}
    </svg>
  );
}

export const IconUpdate = (p: IconProps) => (
  <Svg {...p}><path d="M21 12a9 9 0 1 1-3.2-6.9"/><path d="M21 3v6h-6"/></Svg>
);
export const IconShield = (p: IconProps) => (
  <Svg {...p}><path d="M12 3l7 3v6c0 4.6-3 8.5-7 9.5-4-1-7-4.9-7-9.5V6l7-3z"/><path d="M9 12l2.2 2.2L15.5 10"/></Svg>
);
export const IconLock = (p: IconProps) => (
  <Svg {...p}><rect x="4" y="10" width="16" height="10" rx="2.5"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></Svg>
);
export const IconGlobe = (p: IconProps) => (
  <Svg {...p}><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></Svg>
);
export const IconLayers = (p: IconProps) => (
  <Svg {...p}><path d="M12 2l10 5-10 5L2 7l10-5z"/><path d="M2 12l10 5 10-5M2 17l10 5 10-5"/></Svg>
);
export const IconBolt = (p: IconProps) => (
  <Svg {...p}><path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z"/></Svg>
);
export const IconDownload = (p: IconProps) => (
  <Svg {...p}><path d="M12 3v12m0 0l-4-4m4 4l4-4"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></Svg>
);
export const IconPhone = (p: IconProps) => (
  <Svg {...p}><rect x="6" y="2" width="12" height="20" rx="3"/><circle cx="12" cy="18" r="1"/></Svg>
);
export const IconMonitor = (p: IconProps) => (
  <Svg {...p}><rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></Svg>
);
export const IconArrowLeft = (p: IconProps) => (
  <Svg {...p}><path d="M19 12H5M12 19l-7-7 7-7"/></Svg>
);
export const IconCheck = (p: IconProps) => (
  <Svg {...p}><path d="M4 12l5 5L20 6"/></Svg>
);
export const IconPuzzle = (p: IconProps) => (
  <Svg {...p}><path d="M14 4a2 2 0 1 1 4 0v2h2a2 2 0 0 1 2 2v2a2 2 0 1 1 0 4v4a2 2 0 0 1-2 2h-4a2 2 0 1 1-4 0H6a2 2 0 0 1-2-2v-4a2 2 0 1 1 0-4V8a2 2 0 0 1 2-2h2V4a2 2 0 1 1 4 0"/></Svg>
);
export const IconTranslate = (p: IconProps) => (
  <Svg {...p}><path d="M4 5h7M7 5v2a5 5 0 0 1-5 5M4 9a5 5 0 0 0 7 5"/><path d="M13 19l3-8 3 8M14.5 16h3"/></Svg>
);
export const IconClock = (p: IconProps) => (
  <Svg {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></Svg>
);
export const IconBox = (p: IconProps) => (
  <Svg {...p}><path d="M3 7l9-4 9 4v10l-9 4-9-4V7z"/><path d="M3 7l9 4 9-4M12 11v10"/></Svg>
);
export const IconSparkle = (p: IconProps) => (
  <Svg {...p}><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/></Svg>
);
