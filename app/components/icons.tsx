import type { ReactNode } from "react";

export type IconName =
  | "mail"
  | "download"
  | "external"
  | "briefcase"
  | "layers"
  | "chart"
  | "monitor"
  | "workflow"
  | "search"
  | "database"
  | "layout"
  | "cloud"
  | "code"
  | "server"
  | "spark"
  | "pipeline"
  | "blocks"
  | "graduation"
  | "badge"
  | "pin"
  | "menu"
  | "close"
  | "check"
  | "telegram"
  | "discord";

const glyphs: Record<Exclude<IconName, "telegram" | "discord">, ReactNode> = {
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </>
  ),
  download: (
    <>
      <path d="M12 4v11" />
      <path d="m8 11 4 4 4-4" />
      <path d="M5 19h14" />
    </>
  ),
  external: (
    <>
      <path d="M14 5h5v5" />
      <path d="M19 5 10 14" />
      <path d="M17 13.5V18a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1h4.5" />
    </>
  ),
  briefcase: (
    <>
      <rect x="3" y="7" width="18" height="13" rx="2" />
      <path d="M8 7V5.5A1.5 1.5 0 0 1 9.5 4h5A1.5 1.5 0 0 1 16 5.5V7" />
      <path d="M3 12h18" />
    </>
  ),
  layers: (
    <>
      <path d="m12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83Z" />
      <path d="m22 12.65-9.17 4.16a2 2 0 0 1-1.66 0L2 12.65" />
      <path d="m22 17.65-9.17 4.16a2 2 0 0 1-1.66 0L2 17.65" />
    </>
  ),
  chart: (
    <>
      <path d="M4 19V5" />
      <path d="M4 19h16" />
      <path d="m7 14 3.2-3.2 2.6 2.4L19 7" />
    </>
  ),
  monitor: (
    <>
      <rect x="3" y="4" width="18" height="13" rx="2" />
      <path d="M8 20h8" />
      <path d="M12 17v3" />
    </>
  ),
  workflow: (
    <>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <path d="M6.5 10v3.25c0 1 .8 1.75 1.75 1.75H14" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4 4" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="6" rx="7" ry="3" />
      <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6" />
      <path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
    </>
  ),
  layout: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="M3 9h18" />
      <path d="M9 9v11" />
    </>
  ),
  cloud: (
    <>
      <path d="M7 18h9.5a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.6A3.5 3.5 0 0 0 7 18Z" />
    </>
  ),
  code: (
    <>
      <path d="m8 8-4 4 4 4" />
      <path d="m16 8 4 4-4 4" />
      <path d="m13 6-2 12" />
    </>
  ),
  server: (
    <>
      <rect x="3" y="3" width="18" height="7" rx="1.75" />
      <rect x="3" y="14" width="18" height="7" rx="1.75" />
      <circle cx="7" cy="6.5" r="1.15" fill="currentColor" stroke="none" />
      <circle cx="7" cy="17.5" r="1.15" fill="currentColor" stroke="none" />
    </>
  ),
  spark: (
    <path d="M12 2.75 14.35 9.65 21.25 12 14.35 14.35 12 21.25 9.65 14.35 2.75 12 9.65 9.65 12 2.75Z" />
  ),
  pipeline: (
    <>
      <rect x="1" y="4.5" width="7" height="15" rx="1.75" />
      <path d="m10 8.25 3.6 3.75L10 15.75" />
      <rect x="16" y="4.5" width="7" height="15" rx="1.75" />
    </>
  ),
  blocks: (
    <>
      <path d="M12 3 20.5 7.5v9L12 21 3.5 16.5v-9L12 3Z" />
      <path d="M12 12.25 20.5 7.5" />
      <path d="M12 12.25 3.5 7.5" />
      <path d="M12 12.25V21" />
    </>
  ),
  graduation: (
    <>
      <path d="m2.5 9 9.5-5 9.5 5-9.5 5L2.5 9Z" />
      <path d="M6 11.2V16c0 .8 2.4 2.5 6 2.5s6-1.7 6-2.5v-4.8" />
      <path d="M21.5 9v6" />
    </>
  ),
  badge: (
    <>
      <rect x="5" y="2.75" width="14" height="18.5" rx="2" />
      <path d="M8.5 7.5h7" />
      <path d="M8.5 11.5h7" />
      <path d="m8.5 15.75 1.7 1.7 3.5-3.5" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10Z" />
      <circle cx="12" cy="11" r="2" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </>
  ),
  close: (
    <>
      <path d="m6 6 12 12" />
      <path d="m18 6-12 12" />
    </>
  ),
  check: (
    <path d="m5 12.5 4.2 4.2L19 7.5" />
  ),
};

type IconProps = {
  name: IconName;
  className?: string;
};

export function Icon({ name, className }: IconProps) {
  if (name === "telegram") {
    return (
      <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M21.6 4.3 2.9 11.4c-.9.4-.9 1.1-.2 1.4l4.8 1.5 1.8 5.6c.2.6.1.9.7.9.4 0 .6-.2.9-.5l2.2-2.1 4.6 3.4c.8.5 1.4.2 1.6-.8l2.8-14.2c.3-1.3-.5-1.8-1.5-1.3ZM8.7 13.6l8.8-5.5c.4-.3.8-.1.4.2l-7.2 6.5-.2 2.9-1.8-4.1Z"
        />
      </svg>
    );
  }

  if (name === "discord") {
    return (
      <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M19.3 5.2A16.2 16.2 0 0 0 15.4 4l-.3.6a14.6 14.6 0 0 0-5.2 0L9.6 4a16.4 16.4 0 0 0-3.9 1.2C3.2 8.6 2.5 12 2.8 15.4c1.8 1.3 3.5 2.1 5.2 2.6l.7-1.1a10.4 10.4 0 0 1-1.6-.8l.4-.3c3.3 1.5 6.9 1.5 10.1 0l.4.3c-.5.3-1 .6-1.6.8l.7 1.1c1.7-.5 3.4-1.3 5.2-2.6.4-4.2-.7-7.6-2.9-10.2ZM9.3 14.1c-.9 0-1.7-.8-1.7-1.8s.7-1.8 1.7-1.8 1.7.8 1.7 1.8-.8 1.8-1.7 1.8Zm5.4 0c-.9 0-1.7-.8-1.7-1.8s.7-1.8 1.7-1.8 1.7.8 1.7 1.8-.8 1.8-1.7 1.8Z"
        />
      </svg>
    );
  }

  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {glyphs[name]}
    </svg>
  );
}
