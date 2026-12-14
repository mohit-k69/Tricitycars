import React from "react";
import styles from "./RizzWelcome.module.css";

/**
 * RizzWelcome — the empty-state screen shown before the first chat message.
 *
 * UI only: selecting an option calls `onSelect(id)`. Nothing here talks to the
 * backend; the parent chat screen decides what each option does.
 */

export type RizzOptionId =
  | "car-discovery"
  | "manage-appointments"
  | "trade-in"
  | "financing";

export interface RizzOption {
  id: RizzOptionId;
  title: string;
  hint: string;
  icon: React.ReactNode;
}

const iconProps = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const CarIcon = () => (
  <svg {...iconProps}>
    <path d="M5 16V11l2-5h10l2 5v5" />
    <path d="M3 16h18v2H3z" />
    <circle cx="7.5" cy="13" r="1" />
    <circle cx="16.5" cy="13" r="1" />
  </svg>
);

const CalendarIcon = () => (
  <svg {...iconProps}>
    <rect x="3.5" y="5" width="17" height="15" rx="2" />
    <path d="M3.5 10h17M8 3v4M16 3v4" />
  </svg>
);

const SwapIcon = () => (
  <svg {...iconProps}>
    <path d="M7 7h12l-3-3M17 17H5l3 3" />
  </svg>
);

const WalletIcon = () => (
  <svg {...iconProps}>
    <rect x="3" y="6" width="18" height="13" rx="2" />
    <path d="M16 12.5h2M3 9h18" />
  </svg>
);

const SparkleIcon = () => (
  <svg {...iconProps} width={26} height={26}>
    <path d="M10 4l1.6 4.4L16 10l-4.4 1.6L10 16l-1.6-4.4L4 10l4.4-1.6z" />
    <path d="M18 3v4M16 5h4" />
  </svg>
);

const ChevronIcon = () => (
  <svg {...iconProps} width={16} height={16}>
    <path d="M9 6l6 6-6 6" />
  </svg>
);

export const DEFAULT_RIZZ_OPTIONS: RizzOption[] = [
  {
    id: "car-discovery",
    title: "Start car discovery journey",
    hint: "Find the right car for you",
    icon: <CarIcon />,
  },
  {
    id: "manage-appointments",
    title: "Manage appointments",
    hint: "Book, cancel or reschedule",
    icon: <CalendarIcon />,
  },
  {
    id: "trade-in",
    title: "Value my trade-in",
    hint: "Get an estimate for your car",
    icon: <SwapIcon />,
  },
  {
    id: "financing",
    title: "Financing & offers",
    hint: "EMIs, loans and deals",
    icon: <WalletIcon />,
  },
];

export interface RizzWelcomeProps {
  agentName?: string;
  options?: RizzOption[];
  onSelect?: (id: RizzOptionId) => void;
}

export default function RizzWelcome({
  agentName = "Rizz",
  options = DEFAULT_RIZZ_OPTIONS,
  onSelect,
}: RizzWelcomeProps) {
  return (
    <section className={styles.root} aria-label={`${agentName} welcome`}>
      <div className={styles.badge}>
        <SparkleIcon />
      </div>
      <h1 className={styles.title}>Hi, I&rsquo;m {agentName}</h1>
      <p className={styles.subtitle}>How can I help you today?</p>

      <ul className={styles.options}>
        {options.map((opt) => (
          <li key={opt.id}>
            <button
              type="button"
              className={styles.option}
              onClick={() => onSelect?.(opt.id)}
            >
              <span className={styles.optionIcon}>{opt.icon}</span>
              <span className={styles.optionText}>
                <span className={styles.optionTitle}>{opt.title}</span>
                <span className={styles.optionHint}>{opt.hint}</span>
              </span>
              <span className={styles.chevron}>
                <ChevronIcon />
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
