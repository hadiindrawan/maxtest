export type PlanId = "free" | "pro" | "team";
export type RowId = "runnerMinutes" | "testRuns" | "users" | "integrations" | "support" | "ragTuning" | "sla";

export const YEARLY_DISCOUNT_LABEL = "−20%";

/** Shown for limits that are not decided yet. Replace with the real number, never with a guess. */
export const TBA = "To be announced";

export const RUNNER_MINUTES_NOTE =
  "Runner minutes count runs on Maxtest's runner only. Results pushed in from your own CI or machine are unmetered.";

export const ROWS: { id: RowId; label: string; note?: string }[] = [
  { id: "runnerMinutes", label: "Runner minutes per month", note: RUNNER_MINUTES_NOTE },
  { id: "testRuns", label: "Test runs per month" },
  { id: "users", label: "Users" },
  { id: "integrations", label: "Third-party integrations" },
  { id: "support", label: "Support" },
  { id: "ragTuning", label: "Custom RAG tuning" },
  { id: "sla", label: "SLA guarantees" },
];

export interface Plan {
  id: PlanId;
  name: string;
  recommended: boolean;
  price: { monthly: string; yearly: string };
  usd?: { monthly: string; yearly: string };
  /** `href: "signup"` means the signup URL; anything else is used as is. */
  cta: { label: string; href: string };
  /** "yes" renders a check, "no" renders a dash, anything else is shown as is. */
  values: Record<RowId, string>;
}

export const PLANS: Plan[] = [
  {
    id: "free",
    name: "Free",
    recommended: false,
    price: { monthly: "Rp 0", yearly: "Rp 0" },
    usd: { monthly: "~$0 USD", yearly: "~$0 USD" },
    cta: { label: "Not open yet", href: "signup" },
    values: {
      runnerMinutes: TBA,
      testRuns: TBA,
      users: "3",
      integrations: "Limited",
      support: "Community",
      ragTuning: "no",
      sla: "no",
    },
  },
  {
    id: "pro",
    name: "Pro",
    recommended: true,
    price: { monthly: "Rp 1.199.999", yearly: "Rp 959.999" },
    usd: { monthly: "~$71 USD", yearly: "~$57 USD" },
    cta: { label: "Not open yet", href: "signup" },
    values: {
      runnerMinutes: TBA,
      testRuns: TBA,
      users: "10",
      integrations: "yes",
      support: "Priority",
      ragTuning: "no",
      sla: "no",
    },
  },
  {
    id: "team",
    name: "Team",
    recommended: false,
    price: { monthly: "Talk to us", yearly: "Talk to us" },
    cta: { label: "Contact us", href: "mailto:support@maxtest.id" },
    values: {
      runnerMinutes: "Custom",
      testRuns: "Custom",
      users: "Custom",
      integrations: "yes",
      support: "Dedicated account manager",
      ragTuning: "yes",
      sla: "yes",
    },
  },
];

export const PRICING = {
  eyebrow: "Pricing",
  title: "Pay for what you run.",
  lede: "Two meters: runner minutes on the Pancake Runner and test runs per month. Registration is closed for now, so treat these plans as a preview.",
  faqTitle: "Questions",
};

export const FAQ = [
  {
    question: "Can I try Maxtest before paying?",
    answer: "Not right now. Registration is closed while we work on what's next. A Free plan is planned, and its monthly limits will be listed on this page.",
  },
  {
    question: "What counts as a runner minute?",
    answer: `${RUNNER_MINUTES_NOTE} The time a suite spends executing on the runner is what counts.`,
  },
  {
    question: "What counts as a test run?",
    answer: "One execution of a test case, whether you start it from the dashboard or from your agent.",
  },
  {
    question: "What happens when I reach a limit?",
    answer: "You'll be notified as you approach a limit and can move to Pro at any time. We are still deciding what happens to runs past the limit.",
  },
  {
    question: "Can I cancel anytime?",
    answer: "Yes. You can cancel Pro at any time and keep access until the end of your billing period.",
  },
  {
    question: "Do you offer a yearly discount?",
    answer: "Yes. Yearly billing saves 20% on paid plans.",
  },
];
