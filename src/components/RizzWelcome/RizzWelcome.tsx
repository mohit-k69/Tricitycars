import * as React from "react";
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

/** One option card. `Id` defaults to the built-in ids but can be any string. */
export interface RizzOption<Id extends string = RizzOptionId> {
  id: Id;
  title: string;
  hint?: string;
  icon?: React.ReactNode;
  /** Shows the option but ignores clicks, e.g. for a feature that is not live yet. */
  disabled?: boolean;
}

export const DEFAULT_AGENT_NAME = "Rizz";

const iconProps = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: "false",
} as const;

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

/**
 * The built-in options. Frozen so that no caller can change the shared list
 * for every other screen that uses it; copy it to customise.
 */
export const DEFAULT_RIZZ_OPTIONS: ReadonlyArray<Readonly<RizzOption>> =
  Object.freeze([
    Object.freeze({
      id: "car-discovery",
      title: "Start car discovery journey",
      hint: "Find the right car for you",
      icon: <CarIcon />,
    }),
    Object.freeze({
      id: "manage-appointments",
      title: "Manage appointments",
      hint: "Book, cancel or reschedule",
      icon: <CalendarIcon />,
    }),
    Object.freeze({
      id: "trade-in",
      title: "Value my trade-in",
      hint: "Get an estimate for your car",
      icon: <SwapIcon />,
    }),
    Object.freeze({
      id: "financing",
      title: "Financing & offers",
      hint: "EMIs, loans and deals",
      icon: <WalletIcon />,
    }),
  ]);

type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

export interface RizzWelcomeProps<Id extends string = RizzOptionId> {
  /** Name shown in "Hi, I'm …". Blank values fall back to "Rizz". */
  agentName?: string;
  /** Line under the greeting. */
  subtitle?: string;
  /** The option cards. Defaults to `DEFAULT_RIZZ_OPTIONS`. */
  options?: ReadonlyArray<RizzOption<Id>>;
  /** Called with the id of the option the user picked. */
  onSelect?: (id: Id) => void;
  /** Disables every option, e.g. while the first message is being sent. */
  disabled?: boolean;
  /**
   * Heading level for the greeting. Defaults to 1; pass 2 or lower when the
   * page already has its own <h1>.
   */
  headingLevel?: HeadingLevel;
  className?: string;
}

export default function RizzWelcome<Id extends string = RizzOptionId>({
  agentName,
  subtitle = "How can I help you today?",
  options,
  onSelect,
  disabled = false,
  headingLevel = 1,
  className,
}: RizzWelcomeProps<Id>) {
  const name = agentName?.trim() || DEFAULT_AGENT_NAME;
  // TypeScript infers `Id` from `options`, so with no options it stays the
  // built-in `RizzOptionId` and the defaults match it.
  const list = (options ?? DEFAULT_RIZZ_OPTIONS) as ReadonlyArray<
    RizzOption<Id>
  >;
  const Heading = `h${clampHeading(headingLevel)}` as const;

  // Guard against duplicate ids in custom options: React needs unique keys,
  // and a duplicate would otherwise reuse the wrong button's DOM and state.
  const seen = new Set<string>();

  return (
    <section
      className={className ? `${styles.root} ${className}` : styles.root}
      aria-label={`${name} welcome`}
    >
      <div className={styles.badge} aria-hidden="true">
        <SparkleIcon />
      </div>
      <Heading className={styles.title}>
        Hi, I&rsquo;m {name}
      </Heading>
      {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}

      {list.length > 0 ? (
        <ul className={styles.options}>
          {list.map((opt, index) => {
            const key = seen.has(opt.id) ? `${opt.id}-${index}` : opt.id;
            seen.add(opt.id);
            const isDisabled = disabled || Boolean(opt.disabled);
            return (
              <li key={key}>
                <button
                  type="button"
                  className={styles.option}
                  disabled={isDisabled}
                  onClick={() => onSelect?.(opt.id)}
                >
                  {opt.icon ? (
                    <span className={styles.optionIcon} aria-hidden="true">
                      {opt.icon}
                    </span>
                  ) : null}
                  <span className={styles.optionText}>
                    <span className={styles.optionTitle}>{opt.title}</span>
                    {opt.hint ? (
                      <span className={styles.optionHint}>{opt.hint}</span>
                    ) : null}
                  </span>
                  <span className={styles.chevron} aria-hidden="true">
                    <ChevronIcon />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </section>
  );
}

function clampHeading(level: number): HeadingLevel {
  if (!Number.isFinite(level)) return 1;
  return Math.min(6, Math.max(1, Math.round(level))) as HeadingLevel;
}
