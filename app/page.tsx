import type { ComponentType, CSSProperties, SVGProps } from "react";
import { BoltIcon, XMarkIcon } from "@heroicons/react/24/outline";
import {
  BoltIcon as BoltSolidIcon,
  CalendarDaysIcon as CalendarDaysSolidIcon,
  CheckBadgeIcon as CheckBadgeSolidIcon,
  DocumentTextIcon as DocumentTextSolidIcon,
  ExclamationTriangleIcon as ExclamationTriangleSolidIcon,
  MapPinIcon as MapPinSolidIcon,
  UsersIcon as UsersSolidIcon,
  VideoCameraIcon as VideoCameraSolidIcon,
} from "@heroicons/react/24/solid";

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

const theme = {
  accent: "#c9ef1a",
  accentHover: "#d4f73c",
  card: "#111111",
  panel: "#1a1a1a",
  panelSoft: "#151515",
  iconPanel: "#1b1b1b",
  line: "#2a2a2a",
  lineStrong: "#373737",
  text: "#ededed",
  muted: "#8a8a8a",
  iconMuted: "#9b9b9b",
  logoBg: "#efefef",
  logoText: "#080808",
};

const themeStyle = {
  "--accent": theme.accent,
  "--accent-hover": theme.accentHover,
  "--card": theme.card,
  "--panel": theme.panel,
  "--panel-soft": theme.panelSoft,
  "--icon-panel": theme.iconPanel,
  "--line": theme.line,
  "--line-strong": theme.lineStrong,
  "--text": theme.text,
  "--muted": theme.muted,
  "--icon-muted": theme.iconMuted,
  "--logo-bg": theme.logoBg,
  "--logo-text": theme.logoText,
} as CSSProperties;

const typeScale = {
  campaignTitle: "text-[27px] font-medium leading-none max-sm:text-xl",
  sectionTitle: "text-[20px] font-[500] leading-tight max-sm:text-base",
  bodyText:
    "text-[17px] font-normal leading-[1.45] max-sm:text-sm max-sm:leading-6",
  // above the pills text; Target Industries, Company size, geography ...
  fieldLabel: "text-[17px] font-normal leading-tight max-sm:text-sm",
  // the duration, slots, location
  detailLabel: "text-[17px] font-normal leading-none max-sm:text-sm",
  // below the duration, slots, location
  detailValue: "text-[18px] font-normal leading-none max-sm:text-base",
  // on what's included
  includedLabel: "text-[16px] font-normal leading-tight max-sm:text-sm",
  // mid-market expansion size
  campaignSubtitle: "text-[18px] font-normal leading-none max-sm:text-sm",
  pill: "text-[16.5px] font-[500] leading-tight",
  // All stat cards: compensation and expected activity.
  statValue: "text-[27px] font-[600] leading-none",
  statLabel: "text-[16px] font-normal leading-tight",

  // Application Process, step = 1,2,3. Process Title: Apply, Review..
  // process description is the body
  stepBadge: "text-[18px] font-semibold leading-none",
  processTitle: "text-[18px] font-semibold leading-none",
  processDescription: "text-[14.5px] font-normal leading-[1.45]",
  // Recommendation Score
  recommendationText: "text-sm font-normal",
  scoreValue: "text-lg leading-none",
  scoreLabel: "text-[11px] font-normal",
  button: "text-base font-semibold",
};

const campaign = {
  company: "Acme Corp",
  subtitle: "Mid-market expansion",
  tags: ["SaaS", "HR Tech", "Mid-market"],
  compensation: [
    { value: "$500 USD", label: "Base salary / month" },
    { value: "$180", label: "per qualified meeting" },
  ],
  overview:
    "Book qualified meetings with VP Marketing and RevOps leaders at mid-market companies exploring people and talent platform investments.",
  details: [
    { icon: CalendarDaysSolidIcon, label: "Duration", value: "Jun 9 - Aug 4" },
    { icon: UsersSolidIcon, label: "Slots left", value: "2 of 4" },
    { icon: MapPinSolidIcon, label: "Location", value: "United Kingdom" },
  ],
  profile: [
    { label: "Target industries", items: ["SaaS", "Fintech", "B2B services"] },
    { label: "Company size", items: ["50-100", "100-200", "200-500"] },
    { label: "Geography", items: ["United States", "Canada"] },
    {
      label: "Primary buyer roles",
      items: ["VP Sales", "Head of RevOps", "Sales Director"],
    },
    {
      label: "Qualification rules",
      items: ["Tech stack includes Apollo", "Renewal within 6 months"],
      accent: true,
    },
    {
      label: "Growth stage",
      items: ["Series A", "Series B", "Sales Director"],
    },
  ],
  included: [
    {
      icon: DocumentTextSolidIcon,
      label: "Call script",
      position: "col-start-1",
    },
    { icon: UsersSolidIcon, label: "Contact data", position: "col-start-3" },
    {
      icon: ExclamationTriangleSolidIcon,
      label: "Objection handling",
      position: "col-start-5",
    },
    {
      icon: VideoCameraSolidIcon,
      label: "Company intro",
      position: "col-start-2",
    },
    { icon: BoltSolidIcon, label: "Customer stories", position: "col-start-4" },
  ],
  activity: [
    { value: "~500", label: "New leads provided / week" },
    { value: "2-5", label: "Qualified meetings / week" },
  ],
  process: [
    { title: "Apply", description: "Submit your application" },
    { title: "Review", description: "We'll review within 24-48h" },
    { title: "Approved", description: "Get started & call leads" },
  ],
  recommendations: [
    "You've booked 14+ meetings in HR Tech",
    "Strong performance in outbound campaigns",
    "High answer rate in your recent calls",
  ],
};

function Section({
  title,
  children,
  className = "",
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`mt-5 border-t border-[var(--line)] pt-5 ${className}`}>
      <h2 className={`${typeScale.sectionTitle} text-[var(--text)]`}>
        {title}
      </h2>
      {children}
    </section>
  );
}

function Pill({
  children,
  accent = false,
}: {
  children: string;
  accent?: boolean;
}) {
  return (
    <span
      className={`inline-flex max-w-full items-center break-words rounded-[9px] px-3 py-1.5 ${typeScale.pill} ${
        accent
          ? "bg-violet-500/20 text-violet-300"
          : "bg-neutral-800 text-neutral-300"
      }`}
    >
      {children}
    </span>
  );
}

function CampaignButton({
  children,
  variant = "primary",
}: {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
}) {
  const variants = {
    primary:
      "bg-[var(--accent)] text-neutral-950 hover:bg-[var(--accent-hover)]",
    secondary: "bg-neutral-800 text-neutral-200 hover:bg-neutral-700",
  };

  return (
    <button
      className={`w-full rounded-lg px-4 py-4 ${typeScale.button} transition ${variants[variant]}`}
    >
      {children}
    </button>
  );
}

// 500 USD Base Salary and Per Qualified Meeting
function StatCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="rounded-lg bg-[var(--panel)] px-3 py-4 text-center">
      <p className={`${typeScale.statValue} text-[var(--accent)]`}>{value}</p>
      <p className={`mt-2 ${typeScale.statLabel} text-[var(--muted)]`}>
        {label}
      </p>
    </div>
  );
}

function DetailItem({
  icon: Icon,
  label,
  value,
}: {
  icon: Icon;
  label: string;
  value: string;
}) {
  return (
    <div className="sm:px-3 first:sm:pl-0 last:sm:pr-0">
      <div
        className={`flex items-center gap-2 ${typeScale.detailLabel} text-[var(--muted)]`}
      >
        <Icon className="size-5 max-sm:size-4" />
        {label}
      </div>
      <p className={`mt-3 ${typeScale.detailValue} text-[#e0e0e0]`}>{value}</p>
    </div>
  );
}

function IncludedItem({
  icon: Icon,
  label,
  position,
}: {
  icon: Icon;
  label: string;
  position: string;
}) {
  return (
    <div
      className={`${position} col-span-2 flex min-w-0 flex-col items-center gap-3`}
    >
      <div className="flex size-[54px] items-center justify-center rounded-full bg-[var(--icon-panel)] text-[var(--icon-muted)] max-sm:size-10">
        <Icon className="size-5 max-sm:size-4" />
      </div>
      <p
        className={`max-w-40 ${typeScale.includedLabel} text-[var(--muted)] max-sm:max-w-32`}
      >
        {label}
      </p>
    </div>
  );
}

function ProgressProcess() {
  return (
    <div className="mt-5 grid grid-cols-3 gap-x-5">
      {campaign.process.map((step, index) => (
        <div key={step.title} className="min-w-0">
          <div className="grid grid-cols-[auto_auto_minmax(0,1fr)] items-center gap-x-3">
            <div
              className={`flex size-8 items-center justify-center rounded-full ${typeScale.stepBadge} ${
                index === 0
                  ? "bg-[var(--accent)] text-neutral-950"
                  : "bg-[var(--icon-panel)] text-[var(--text)] ring-1 ring-[var(--line)]"
              }`}
            >
              {index + 1}
            </div>
            <p className={`${typeScale.processTitle} text-[var(--text)]`}>
              {step.title}
            </p>
            {index < campaign.process.length - 1 ? (
              <div className="h-px bg-[#353535]" />
            ) : null}
          </div>
          <p
            className={`ml-11 mt-3 ${typeScale.processDescription} text-[var(--muted)]`}
          >
            {step.description}
          </p>
        </div>
      ))}
    </div>
  );
}

function RecommendationScore() {
  return (
    <section className="mt-6 rounded-lg border border-[var(--line-strong)] bg-[var(--panel-soft)] p-4">
      <h2 className={`${typeScale.sectionTitle} text-[var(--text)]`}>
        Recommendation Score
      </h2>
      <div className="mt-4 flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-9">
        <div className="relative mx-auto size-24 shrink-0 rounded-full bg-[conic-gradient(var(--accent)_0_92%,#313131_92%_100%)] p-2.5 sm:mx-0">
          <div className="flex size-full flex-col items-center justify-center rounded-full bg-[var(--panel-soft)]">
            <span className={`${typeScale.scoreValue} text-neutral-100`}>
              92%
            </span>
            <span className={`${typeScale.scoreLabel} text-[var(--accent)]`}>
              Excellent
            </span>
          </div>
        </div>
        <ul className="space-y-2">
          {campaign.recommendations.map((item) => (
            <li
              key={item}
              className={`flex items-start gap-2 ${typeScale.recommendationText} text-[var(--muted)]`}
            >
              <CheckBadgeSolidIcon className="mt-0.5 size-5 shrink-0 text-[var(--accent)]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function CampaignLogo() {
  return (
    <img
      src="/logo-image.png"
      alt="Acme Corp logo"
      className="size-[80px] shrink-0 rounded-xl object-contain max-sm:size-16 max-sm:rounded-lg"
    />
  );
}

export default function Page() {
  return (
    <main
      className="min-h-screen bg-white px-3 py-4 font-sans text-neutral-100 sm:px-6 sm:py-8"
      style={themeStyle}
    >
      <section className="relative mx-auto w-full max-w-[600px] rounded-[20px] border border-neutral-800/80 bg-[var(--card)] px-6 pb-8 pt-[88px] shadow-[0_0_0_1px_rgba(255,255,255,0.03),0_24px_80px_rgba(0,0,0,0.35)] max-sm:max-w-[464px] max-sm:rounded-[28px] max-sm:p-4">
        <header className="flex items-start justify-between gap-6">
          <div className="flex min-w-0 items-center gap-[26px] max-sm:gap-4">
            <CampaignLogo />
            <div className="min-w-0">
              <h1
                className={`truncate ${typeScale.campaignTitle} tracking-normal text-[var(--text)]`}
              >
                {campaign.company}
              </h1>
              <p
                className={`mt-2 truncate ${typeScale.campaignSubtitle} text-[var(--muted)] max-sm:mt-1`}
              >
                {campaign.subtitle}
              </p>
            </div>
          </div>
          <button
            className="absolute right-12 top-12 rounded-full p-1 text-[var(--muted)] transition hover:bg-neutral-900 hover:text-neutral-200 max-sm:static"
            aria-label="Close campaign details"
          >
            <XMarkIcon className="size-7 stroke-[2.1] max-sm:size-5" />
          </button>
        </header>

        <div className="mt-8 flex flex-wrap gap-3 max-sm:mt-5 max-sm:gap-2">
          {campaign.tags.map((tag) => (
            <Pill key={tag}>{tag}</Pill>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-2 gap-4">
          {campaign.compensation.map((stat) => (
            <StatCard key={stat.label} {...stat} />
          ))}
        </div>

        <Section title="Overview">
          <p className={`mt-4 ${typeScale.bodyText} text-[var(--muted)]`}>
            {campaign.overview}
          </p>
        </Section>

        <section className="mt-4 grid grid-cols-1 gap-3 border-y border-[var(--line)] py-4 sm:grid-cols-3 sm:divide-x sm:divide-[var(--line)]">
          {campaign.details.map((detail) => (
            <DetailItem key={detail.label} {...detail} />
          ))}
        </section>

        <section className="mt-4">
          <h2 className={`${typeScale.sectionTitle} text-[var(--text)]`}>
            Ideal Customer Profile
          </h2>
          <div className="mt-5 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            {campaign.profile.map((section) => (
              <div key={section.label} className="min-w-0 overflow-hidden">
                <h3 className={`${typeScale.fieldLabel} truncate text-[var(--muted)]`}>
                  {section.label}
                </h3>
                <div className="mt-3 flex max-w-full flex-wrap gap-2.5 overflow-hidden">
                  {section.items.map((item) => (
                    <Pill key={item} accent={section.accent}>
                      {item}
                    </Pill>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <Section title="What's Included">
          <div className="mt-6 grid grid-cols-6 gap-x-0 gap-y-6 text-center max-sm:mt-4 max-sm:gap-y-5">
            {campaign.included.map((item) => (
              <IncludedItem key={item.label} {...item} />
            ))}
          </div>
        </Section>

        <Section title="Expected Activity">
          <div className="mt-4 grid grid-cols-2 gap-4">
            {campaign.activity.map((stat) => (
              <StatCard key={stat.label} {...stat} />
            ))}
          </div>
        </Section>

        <Section title="Application Process">
          <ProgressProcess />
        </Section>

        <RecommendationScore />

        <div className="mt-8 space-y-3">
          <CampaignButton>Apply to campaign</CampaignButton>
          <CampaignButton variant="secondary">Save to shortlist</CampaignButton>
        </div>
      </section>
    </main>
  );
}
