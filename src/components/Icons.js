/**
 * Lightweight, dependency-free icon set.
 * Brand glyphs are filled; UI glyphs are 24px stroke icons.
 */

function strokeProps({ size = 24, strokeWidth = 1.75, ...rest }) {
  return {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
    focusable: false,
    ...rest,
  };
}

function fillProps({ size = 24, ...rest }) {
  return {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'currentColor',
    'aria-hidden': true,
    focusable: false,
    ...rest,
  };
}

/* ---------------------------------- Brand --------------------------------- */

export function GithubIcon(props) {
  return (
    <svg {...fillProps(props)}>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

export function LinkedinIcon(props) {
  return (
    <svg {...fillProps(props)}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
    </svg>
  );
}

export function InstagramIcon(props) {
  return (
    <svg {...fillProps(props)}>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

export function LeetcodeIcon(props) {
  return (
    <svg {...fillProps(props)}>
      <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
    </svg>
  );
}

/* ---------------------------------- UI ------------------------------------ */

export function ArrowUpRightIcon(props) {
  return (
    <svg {...strokeProps(props)}>
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export function ArrowRightIcon(props) {
  return (
    <svg {...strokeProps(props)}>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

export function ArrowDownIcon(props) {
  return (
    <svg {...strokeProps(props)}>
      <path d="M12 4v15M6 13l6 6 6-6" />
    </svg>
  );
}

export function ArrowUpIcon(props) {
  return (
    <svg {...strokeProps(props)}>
      <path d="M12 20V5M6 11l6-6 6 6" />
    </svg>
  );
}

export function DownloadIcon(props) {
  return (
    <svg {...strokeProps(props)}>
      <path d="M12 3v12M7 10l5 5 5-5M4 19h16" />
    </svg>
  );
}

export function ExternalLinkIcon(props) {
  return (
    <svg {...strokeProps(props)}>
      <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
    </svg>
  );
}

export function MailIcon(props) {
  return (
    <svg {...strokeProps(props)}>
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m3.5 7.5 8.5 6 8.5-6" />
    </svg>
  );
}

export function CopyIcon(props) {
  return (
    <svg {...strokeProps(props)}>
      <rect x="9" y="9" width="12" height="12" rx="2.5" />
      <path d="M5 15H4.5A1.5 1.5 0 0 1 3 13.5v-9A1.5 1.5 0 0 1 4.5 3h9A1.5 1.5 0 0 1 15 4.5V5" />
    </svg>
  );
}

export function CheckIcon(props) {
  return (
    <svg {...strokeProps(props)}>
      <path d="m4.5 12.5 5 5 10-11" />
    </svg>
  );
}

export function SunIcon(props) {
  return (
    <svg {...strokeProps(props)}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2.5M12 19.5V22M4.93 4.93l1.77 1.77M17.3 17.3l1.77 1.77M2 12h2.5M19.5 12H22M4.93 19.07 6.7 17.3M17.3 6.7l1.77-1.77" />
    </svg>
  );
}

export function MoonIcon(props) {
  return (
    <svg {...strokeProps(props)}>
      <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z" />
    </svg>
  );
}

export function MenuIcon(props) {
  return (
    <svg {...strokeProps(props)}>
      <path d="M4 7h16M4 12h16M10 17h10" />
    </svg>
  );
}

export function CloseIcon(props) {
  return (
    <svg {...strokeProps(props)}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function ChevronDownIcon(props) {
  return (
    <svg {...strokeProps(props)}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function SparkleIcon(props) {
  return (
    <svg {...fillProps(props)}>
      <path d="M12 1.5c.4 5.6 4.4 9.6 10.5 10.5C16.4 12.9 12.4 16.9 12 22.5 11.6 16.9 7.6 12.9 1.5 12 7.6 11.1 11.6 7.1 12 1.5Z" />
    </svg>
  );
}

export function QuoteIcon(props) {
  return (
    <svg {...fillProps(props)}>
      <path d="M9.6 5C6 6.4 3.5 9.6 3.5 13.7V19h6.8v-6.5H7c.2-1.9 1.3-3.1 3.4-4L9.6 5Zm10 0c-3.6 1.4-6.1 4.6-6.1 8.7V19h6.8v-6.5H17c.2-1.9 1.3-3.1 3.4-4L19.6 5Z" />
    </svg>
  );
}

export function CodeIcon(props) {
  return (
    <svg {...strokeProps(props)}>
      <path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16" />
    </svg>
  );
}

export function LayoutIcon(props) {
  return (
    <svg {...strokeProps(props)}>
      <rect x="3" y="3" width="18" height="18" rx="3" />
      <path d="M3 9h18M9 21V9" />
    </svg>
  );
}

export function LayersIcon(props) {
  return (
    <svg {...strokeProps(props)}>
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12.5 9 5 9-5M3 16.5l9 5 9-5" />
    </svg>
  );
}

export function ShieldIcon(props) {
  return (
    <svg {...strokeProps(props)}>
      <path d="M12 3 4.5 6v5.5c0 4.6 3.1 8 7.5 9.5 4.4-1.5 7.5-4.9 7.5-9.5V6L12 3Z" />
      <path d="m8.8 12 2.2 2.2 4.2-4.4" />
    </svg>
  );
}

export function UsersIcon(props) {
  return (
    <svg {...strokeProps(props)}>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M2.8 20c.4-3.2 2.8-5.3 6.2-5.3s5.8 2.1 6.2 5.3M16 5.2a3.2 3.2 0 0 1 0 6.1M18.2 14.9c1.8.7 2.8 2.4 3 4.6" />
    </svg>
  );
}

export function ServerIcon(props) {
  return (
    <svg {...strokeProps(props)}>
      <rect x="3" y="4" width="18" height="7" rx="2" />
      <rect x="3" y="13" width="18" height="7" rx="2" />
      <path d="M7 7.5h.01M7 16.5h.01M11 7.5h5M11 16.5h5" />
    </svg>
  );
}

export function WrenchIcon(props) {
  return (
    <svg {...strokeProps(props)}>
      <path d="M14.5 6.5a4 4 0 0 0 5 5L11 20a2.1 2.1 0 0 1-3-3L16.5 8.5" />
      <path d="M14.5 6.5 13 5a4 4 0 0 1 5.5-1L16 6.5l1.5 1.5 2.5-2.5a4 4 0 0 1-1 5.5" />
    </svg>
  );
}

export function CoffeeIcon(props) {
  return (
    <svg {...strokeProps(props)}>
      <path d="M4 9h13v5.5A4.5 4.5 0 0 1 12.5 19h-4A4.5 4.5 0 0 1 4 14.5V9Z" />
      <path d="M17 10.5h1.2a2.8 2.8 0 0 1 0 5.5H17M8 3.5c0 1 .8 1.3.8 2.3M12 3.5c0 1 .8 1.3.8 2.3" />
    </svg>
  );
}

export function HeartIcon(props) {
  return (
    <svg {...strokeProps(props)}>
      <path d="M12 20.3 4.7 13a4.8 4.8 0 0 1 0-6.8 4.7 4.7 0 0 1 6.7 0l.6.6.6-.6a4.7 4.7 0 0 1 6.7 0 4.8 4.8 0 0 1 0 6.8l-7.3 7.3Z" />
    </svg>
  );
}

export const iconMap = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  instagram: InstagramIcon,
  leetcode: LeetcodeIcon,
  layout: LayoutIcon,
  layers: LayersIcon,
  shield: ShieldIcon,
  users: UsersIcon,
  code: CodeIcon,
  server: ServerIcon,
  wrench: WrenchIcon,
  coffee: CoffeeIcon,
  heart: HeartIcon,
  mail: MailIcon,
};
