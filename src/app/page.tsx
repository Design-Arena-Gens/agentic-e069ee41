import type { ReactNode, SVGProps } from "react";
import {
  ArrowRight,
  BarChart3,
  BellRing,
  Building2,
  CalendarCheck2,
  ClipboardCheck,
  MessageSquare,
  MessageSquareDot,
  ShieldCheck,
  Sparkles,
  Users2,
} from "lucide-react";

const navigation = [
  { label: "Platform", href: "#platform" },
  { label: "Tenant Care", href: "#tenant-care" },
  { label: "Operations", href: "#operations" },
  { label: "Resources", href: "#resources" },
];

const highlights = [
  { metric: "120K+", label: "Tenants served monthly" },
  { metric: "98%", label: "Service SLA compliance" },
  { metric: "65%", label: "Faster inquiry resolution" },
  { metric: "40+", label: "Cities powered worldwide" },
];

const featureItems = [
  {
    title: "Portfolio Command Center",
    description:
      "Live dashboards align every property manager on occupancy, maintenance, and tenant sentiment.",
    icon: Building2,
    points: [
      "Unified multi-location occupancy map",
      "Predictive maintenance scheduling",
      "Portfolio-wide health scoring",
    ],
  },
  {
    title: "Tenant Experience OS",
    description:
      "Proactive communication tools anticipate tenant needs and keep every resident informed.",
    icon: MessageSquareDot,
    points: [
      "AI triage for incoming requests",
      "Smart notifications per property",
      "Self-service knowledge base",
    ],
  },
  {
    title: "Operations Automations",
    description:
      "Automate assignments, approvals, and follow-ups with configurable workflows built for rental chains.",
    icon: ClipboardCheck,
    points: [
      "Customizable service-level policies",
      "Auto-routing to on-site teams",
      "Escalations that never miss hand-offs",
    ],
  },
];

const serviceCatalog = [
  {
    name: "Maintenance & Repairs",
    description:
      "From plumbing incidents to HVAC tune-ups, prioritize work orders and keep tenants updated every step.",
    icon: ToolsIcon,
  },
  {
    name: "Move-ins & Renewals",
    description:
      "Automate move-in checklists, digital key handover, deposits, and renewal reminders across the chain.",
    icon: CalendarCheck2,
  },
  {
    name: "Community Engagement",
    description:
      "Localized announcements, event coordination, and sentiment tracking for every building community.",
    icon: Users2,
  },
  {
    name: "Payments & Compliance",
    description:
      "Centralize rent collection, ledger sync, and compliance documentation with secure audit trails.",
    icon: ShieldCheck,
  },
];

const inquiryStages = [
  {
    title: "Smart Intake",
    description:
      "Tenants submit needs via portal, SMS, or kiosk. AI enriches requests with location, priority, and sentiment.",
    icon: Sparkles,
  },
  {
    title: "Auto Assignment",
    description:
      "StayFlow routes tasks to on-site techs, contractors, or concierge teams with contextual property data.",
    icon: ArrowRight,
  },
  {
    title: "Live Tracking",
    description:
      "Tenants track progress in real time while managers monitor SLA countdowns and compliance alerts.",
    icon: BarChart3,
  },
  {
    title: "Feedback Loop",
    description:
      "Capture tenant feedback, unlock review prompts, and feed insights into predictive service scoring.",
    icon: MessageSquare,
  },
];

const faqs = [
  {
    question: "Does StayFlow integrate with our existing PMS and access control?",
    answer:
      "Yes. StayFlow offers native connectors for leading PMS platforms, payment gateways, IoT sensors, and access control suites. Our open API layers on top of the stack you already use.",
  },
  {
    question: "How quickly can we onboard multiple properties?",
    answer:
      "Portfolio onboarding typically takes less than four weeks. We import historical tenant data, configure workflows per location, and train on-site teams with scenario-based playbooks.",
  },
  {
    question: "Can tenants submit inquiries without the mobile app?",
    answer:
      "Absolutely. Residents can engage via SMS, email, WhatsApp, the tenant portal, lobby kiosks, or concierge tablets—every channel centralizes into StayFlow’s command center.",
  },
  {
    question: "Is there granular permissioning for staff and vendors?",
    answer:
      "Role-based spaces ensure leasing, maintenance, finance, and vendor partners only see the properties, tenants, and workstreams they’re assigned to.",
  },
];

function ToolsIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" {...props}>
      <path
        d="M14 7l3 3-8.5 8.5a5 5 0 1 1-7.07-7.07L10 3l3 3-8 8"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17 4l3 3a2 2 0 0 1 0 2.83L17 12"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Home() {
  return (
    <div className="relative mx-auto flex min-h-screen max-w-[1600px] flex-col overflow-hidden px-6 pb-24 pt-10 sm:px-10 lg:px-16">
      <div className="absolute inset-x-12 top-10 h-72 rounded-[48px] bg-surface blur-[1px]" />
      <header className="relative z-10 flex items-center justify-between rounded-full border border-slate-200/70 bg-white/70 px-6 py-4 shadow-xl backdrop-blur-lg">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-sky-400 text-white shadow-lg">
            <BellRing className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">
              StayFlow
            </p>
            <p className="text-base font-medium text-slate-700">
              Tenant Experience Platform
            </p>
          </div>
        </div>
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="transition hover:text-slate-900"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button className="hidden rounded-full border border-slate-200/60 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-blue-400/70 hover:text-blue-600 md:inline-flex">
            View Pricing
          </button>
          <button className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 via-blue-500 to-sky-400 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:shadow-blue-500/40">
            Book Demo
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </button>
        </div>
      </header>

      <main className="relative z-10 mt-16 space-y-28">
        <section className="mx-auto max-w-6xl text-center">
          <span className="pill inline-flex items-center gap-2 px-5 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-blue-700 shadow-sm shadow-blue-500/10">
            ORCHESTRATE EVERY TENANT TOUCHPOINT
          </span>
          <h1 className="mt-7 text-balance text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Manage your entire rental chain with a tenant-first operating system.
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-slate-600">
            StayFlow unifies property operations, communications, maintenance, and concierge
            services so you can delight tenants, empower teams, and scale your rental portfolio
            without friction.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button className="group inline-flex items-center gap-3 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-2xl shadow-slate-800/40 transition hover:bg-slate-700">
              Launch Tenant Portal
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
            </button>
            <button className="inline-flex items-center gap-2 rounded-full border border-slate-300/80 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-slate-400">
              <PlayPill />
              Watch Platform Tour
            </button>
          </div>

          <div className="relative mx-auto mt-16 max-w-5xl rounded-3xl border border-slate-200/80 bg-white/80 p-8 shadow-[0_35px_80px_-40px_rgba(30,64,175,0.45)] backdrop-blur-xl">
            <div className="absolute -top-10 right-12 hidden rounded-full bg-white/90 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-500 shadow-lg shadow-blue-500/20 md:inline-flex">
              LIVE PORTFOLIO SNAPSHOT
            </div>
            <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
              <div className="space-y-6">
                <div className="flex items-center justify-between rounded-2xl border border-slate-200/70 bg-gradient-to-br from-blue-50 to-white p-5">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-600">
                      Occupancy Trend
                    </p>
                    <p className="mt-2 text-3xl font-semibold text-slate-900">
                      96.3%
                      <span className="ml-2 text-base font-medium text-green-500">
                        +2.4% WoW
                      </span>
                    </p>
                  </div>
                  <Sparkline className="h-20 w-44 text-blue-500" />
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="tilt-card rounded-2xl p-5 text-left text-slate-900">
                    <p className="text-xs font-semibold uppercase tracking-[0.28em] text-blue-700">
                      Active Insights
                    </p>
                    <ul className="mt-3 space-y-2 text-sm text-slate-700">
                      <li className="flex items-center gap-2">
                        <Sparkles className="h-4 w-4 text-blue-600" />
                        Predict HVAC service before heatwave in 4 towers.
                      </li>
                      <li className="flex items-center gap-2">
                        <ShieldCheck className="h-4 w-4 text-blue-600" />
                        Compliance renewal due for 12 waterfront leases.
                      </li>
                      <li className="flex items-center gap-2">
                        <MessageSquare className="h-4 w-4 text-blue-600" />
                        Concierge chat volume spikes every Friday 5pm.
                      </li>
                    </ul>
                  </div>
                  <div className="rounded-2xl border border-slate-200/70 bg-white/90 p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">
                      Today&apos;s Playbook
                    </p>
                    <div className="mt-4 space-y-3 text-sm text-slate-700">
                      <PlaybookItem
                        title="Finalize renewal offers"
                        meta="18 leases · High priority"
                      />
                      <PlaybookItem
                        title="Prep welcome kits"
                        meta="7 move-ins · Midtown Cluster"
                      />
                      <PlaybookItem
                        title="Close weekend inquiries"
                        meta="23 open chats · Hospitality Desk"
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-5 rounded-2xl border border-slate-200/80 bg-slate-900/90 p-6 text-left text-slate-100 shadow-inner backdrop-blur-md">
                <p className="text-xs font-semibold uppercase tracking-[0.32em] text-sky-300">
                  Concierge Status Board
                </p>
                <div className="space-y-4">
                  <StatusRow
                    label="Urgent"
                    amount="8"
                    badge="Fire alarm reset / Tower 4"
                    accent="from-red-500/80 to-red-400/70"
                  />
                  <StatusRow
                    label="In Progress"
                    amount="42"
                    badge="Cleaning, Maintenance, Deliveries"
                    accent="from-blue-500/80 to-sky-400/70"
                  />
                  <StatusRow
                    label="Waiting Approval"
                    amount="19"
                    badge="Vendor quotes needed"
                    accent="from-amber-400/90 to-orange-400/80"
                  />
                  <StatusRow
                    label="Resolved Today"
                    amount="118"
                    badge="Avg response 7m"
                    accent="from-emerald-500/80 to-teal-400/80"
                  />
                </div>
                <div className="mt-auto rounded-2xl border border-slate-700/60 bg-slate-800/70 p-4 shadow-inner">
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-300">
                    Tenant Pulse
                  </p>
                  <p className="mt-3 text-3xl font-semibold text-white">4.8</p>
                  <p className="mt-1 text-sm text-slate-300">
                    1,294 reviews in the past 30 days
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="platform"
          className="mx-auto max-w-6xl rounded-3xl border border-slate-200/80 bg-white/80 p-10 shadow-[0_25px_70px_-50px_rgba(15,23,42,0.55)] backdrop-blur-xl"
        >
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <span className="pill inline-flex px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-blue-700">
                PLATFORM PILLARS
              </span>
              <h2 className="mt-6 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                One platform to run every property, tenant, and stakeholder touchpoint.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                StayFlow replaces fragmented tools with a connected command center. Give your
                teams shared context, automate repeatable work, and create a consistent tenant
                experience regardless of location.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Tag>Portfolio-level analytics</Tag>
                <Tag>Tenant concierge portal</Tag>
                <Tag>Vendor collaboration</Tag>
                <Tag>Automated compliance</Tag>
              </div>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {featureItems.map((feature) => (
                <article
                  key={feature.title}
                  className="flex flex-col gap-4 rounded-2xl border border-slate-200/80 bg-white/90 p-6 shadow-lg shadow-slate-100"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-600/10 text-blue-600">
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">{feature.title}</h3>
                    <p className="mt-2 text-sm text-slate-600">{feature.description}</p>
                  </div>
                  <ul className="mt-auto space-y-2 text-sm text-slate-700">
                    {feature.points.map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <span className="mt-1 inline-flex h-1.5 w-1.5 shrink-0 rounded-full bg-blue-500" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="tenant-care"
          className="mx-auto max-w-6xl space-y-10 text-center md:text-left"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="pill inline-flex px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-blue-700">
                TENANT EXPERIENCE
              </span>
              <h2 className="mt-6 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                Anticipate every tenant need before it becomes an inquiry.
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">
                Personalized journeys nurture residents with proactive communication, concierge
                services, and community engagement. Responsive operations keep satisfaction high
                and churn low.
              </p>
            </div>
            <a
              href="#demo"
              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition hover:text-blue-500"
            >
              Explore tenant portal preview
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {serviceCatalog.map((service) => (
              <article
                key={service.name}
                className="flex flex-col gap-4 rounded-2xl border border-slate-200/80 bg-white/90 p-6 shadow-lg shadow-blue-100/30"
              >
                <service.icon className="h-8 w-8 text-blue-600" />
                <h3 className="text-lg font-semibold text-slate-900">{service.name}</h3>
                <p className="text-sm text-slate-600">{service.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section
          id="operations"
          className="mx-auto max-w-6xl rounded-3xl border border-slate-200/70 bg-white/85 p-10 shadow-[0_30px_70px_-50px_rgba(30,64,175,0.45)] backdrop-blur-lg"
        >
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr]">
            <div className="space-y-6">
              <span className="pill inline-flex px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-blue-700">
                INQUIRY WORKFLOWS
              </span>
              <h2 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                Resolve tenant inquiries with intelligent, accountable workflows.
              </h2>
              <p className="text-base leading-relaxed text-slate-600">
                Every inquiry feeds into StayFlow’s automation engine. Standardize processes,
                enforce SLAs, and keep residents in the loop with delightful status updates.
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                <MetricCard label="Avg Response Time" value="6m 12s" trend="+38% faster" />
                <MetricCard label="On-time Resolutions" value="97.2%" trend="+5.4 pts QoQ" />
              </div>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              {inquiryStages.map((stage) => (
                <article
                  key={stage.title}
                  className="flex flex-col gap-4 rounded-2xl border border-slate-200/70 bg-white/90 p-6 shadow-lg"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600/10 text-blue-600">
                    <stage.icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-semibold text-slate-900">{stage.title}</h3>
                  <p className="text-sm text-slate-600">{stage.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          id="resources"
          className="mx-auto max-w-6xl rounded-3xl border border-slate-200/80 bg-white/85 p-10 backdrop-blur-lg"
        >
          <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <span className="pill inline-flex px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-blue-700">
                CUSTOMER STORIES
              </span>
              <h2 className="mt-6 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                Rental leaders scale consistency, compliance, and care with StayFlow.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                From luxury high-rises to multi-city property portfolios, operations teams rely
                on StayFlow to streamline demand, improve transparency, and unlock smarter
                decisions with data.
              </p>
              <Testimonial />
            </div>
            <div className="rounded-3xl border border-slate-200/70 bg-gradient-to-br from-blue-50 via-white to-white/90 p-8 shadow-xl shadow-blue-100">
              <h3 className="text-lg font-semibold text-slate-900">
                Instant operational clarity.
              </h3>
              <p className="mt-3 text-sm text-slate-600">
                Bring all tenant activity and on-site coordination into a single pane of glass.
                Configure dashboards per region, monitor revenue leakage, and trigger automations
                before service gaps appear.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {highlights.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-blue-200/60 bg-white/90 p-5 shadow-sm"
                  >
                    <p className="text-3xl font-semibold text-blue-600">{item.metric}</p>
                    <p className="mt-2 text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-8 rounded-2xl border border-blue-200/60 bg-white/95 p-6 shadow-sm">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-blue-600">
                  SAMPLE INQUIRY PIPELINE
                </p>
                <ul className="mt-4 space-y-3 text-sm text-slate-700">
                  <li className="flex items-center justify-between">
                    <span>Service Requests</span>
                    <span className="font-semibold text-slate-900">112 open · 38 SLA risk</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span>Concierge & Deliveries</span>
                    <span className="font-semibold text-slate-900">56 open · 4 escalated</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span>Billing & Renewals</span>
                    <span className="font-semibold text-slate-900">33 open · 0 overdue</span>
                  </li>
                  <li className="flex items-center justify-between">
                    <span>Community Feedback</span>
                    <span className="font-semibold text-slate-900">22 open · 18 positive</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl space-y-8">
          <div className="text-center">
            <span className="pill inline-flex px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-blue-700">
              QUESTIONS
            </span>
            <h2 className="mt-6 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Everything you need to modernize your rental chain.
            </h2>
            <p className="mt-3 text-base text-slate-600">
              If you don&apos;t see your answer, our team will walk you through platform capabilities
              on a personalized demo.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-2xl border border-slate-200/80 bg-white/85 p-6 shadow-sm"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between text-left text-base font-semibold text-slate-900">
                  {faq.question}
                  <span className="ml-4 flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition group-open:rotate-45 group-open:border-blue-200 group-open:text-blue-600">
                    +
                  </span>
                </summary>
                <p className="mt-4 text-sm text-slate-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer
        id="demo"
        className="relative z-10 mt-28 rounded-3xl border border-slate-200/80 bg-slate-900 px-8 py-12 text-white shadow-[0_35px_80px_-50px_rgba(15,23,42,0.75)]"
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_0.8fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.4em] text-sky-300">
              READY FOR NEXT-LEVEL TENANT CARE
            </p>
            <h2 className="mt-6 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Schedule a consult with our operations specialists.
            </h2>
            <p className="mt-4 max-w-xl text-sm text-slate-300">
              Get a custom blueprint for your rental chain, benchmark your current tenant
              satisfaction, and deploy StayFlow in record time.
            </p>
            <div className="mt-8 flex flex-wrap gap-6">
              <div>
                <p className="text-2xl font-semibold text-white">14 days</p>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                  average go-live
                </p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-white">4.9 / 5</p>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                  customer rating
                </p>
              </div>
            </div>
          </div>
          <form className="space-y-4 rounded-2xl border border-slate-700 bg-slate-800 p-6 shadow-inner">
            <div>
              <label className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Alex Johnson"
                className="mt-2 w-full rounded-xl border border-slate-600 bg-slate-900 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/40"
              />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
                Work Email
              </label>
              <input
                type="email"
                placeholder="operations@stayflow.com"
                className="mt-2 w-full rounded-xl border border-slate-600 bg-slate-900 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/40"
              />
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
                Portfolio Size
              </label>
              <select className="mt-2 w-full rounded-xl border border-slate-600 bg-slate-900 px-4 py-3 text-sm text-white focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/40">
                <option value="under-10">Under 10 buildings</option>
                <option value="10-25">10 - 25 buildings</option>
                <option value="26-75">26 - 75 buildings</option>
                <option value="75-plus">75+ buildings</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
                What can we prepare?
              </label>
              <textarea
                rows={3}
                placeholder="Tell us about your tenant experience goals..."
                className="mt-2 w-full resize-none rounded-xl border border-slate-600 bg-slate-900 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/40"
              />
            </div>
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 via-blue-400 to-sky-400 px-5 py-3 text-sm font-semibold text-white transition hover:shadow-lg hover:shadow-blue-500/30"
            >
              Request Strategy Session
              <ArrowRight className="h-4 w-4" />
            </button>
            <p className="text-[11px] leading-relaxed text-slate-400">
              By submitting this form you agree to StayFlow’s{" "}
              <a href="#" className="text-sky-300 hover:text-sky-200">
                terms
              </a>{" "}
              and{" "}
              <a href="#" className="text-sky-300 hover:text-sky-200">
                privacy policy
              </a>
              .
            </p>
          </form>
        </div>
        <div className="mt-10 flex flex-col gap-6 border-t border-slate-800 pt-8 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} StayFlow. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-4">
            <a href="#" className="transition hover:text-white">
              Security
            </a>
            <a href="#" className="transition hover:text-white">
              Status
            </a>
            <a href="#" className="transition hover:text-white">
              Careers
            </a>
            <a href="#" className="transition hover:text-white">
              Contact
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

function PlayPill() {
  return (
    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-800">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth="1.5"
        stroke="currentColor"
        className="h-4 w-4"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M7.5 7.5l9 4.5-9 4.5v-9z"
        />
      </svg>
    </span>
  );
}

function PlaybookItem({ title, meta }: { title: string; meta: string }) {
  return (
    <div className="rounded-xl border border-slate-200/70 bg-white/90 px-4 py-3 shadow-sm">
      <p className="text-sm font-semibold text-slate-900">{title}</p>
      <p className="text-xs text-slate-500">{meta}</p>
    </div>
  );
}

function StatusRow({
  label,
  amount,
  badge,
  accent,
}: {
  label: string;
  amount: string;
  badge: string;
  accent: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-700/60 bg-slate-800/70 p-4">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-white">{label}</p>
        <span className={`inline-flex items-center rounded-full bg-gradient-to-r ${accent} px-3 py-1 text-xs font-semibold text-white`}>
          {amount}
        </span>
      </div>
      <p className="mt-3 text-xs text-slate-300">{badge}</p>
    </div>
  );
}

function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-slate-200/80 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">
      {children}
    </span>
  );
}

function MetricCard({
  label,
  value,
  trend,
}: {
  label: string;
  value: string;
  trend: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200/70 bg-white/95 p-5 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-500">
        {label}
      </p>
      <p className="mt-3 text-2xl font-semibold text-slate-900">{value}</p>
      <p className="mt-1 text-xs font-medium text-emerald-500">{trend}</p>
    </div>
  );
}

function Testimonial() {
  return (
    <div className="mt-8 rounded-2xl border border-blue-200/60 bg-white/90 p-6 shadow-sm">
      <p className="text-sm text-slate-700">
        “StayFlow gives our operations team the vantage point we always wanted. We coordinate
        50+ buildings across 6 cities and now resolve tenant needs 2× faster with zero manual
        check-ins.”
      </p>
      <div className="mt-4 flex items-center gap-3">
        <div className="h-12 w-12 rounded-full bg-gradient-to-br from-blue-500 to-sky-400" />
        <div>
          <p className="text-sm font-semibold text-slate-900">Morgan Ellis</p>
          <p className="text-xs text-slate-500">COO, Elevate Living Collection</p>
        </div>
      </div>
    </div>
  );
}

function Sparkline({
  className,
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 180 80"
      fill="none"
      className={className}
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <linearGradient id="spark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.18" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M5 60L25 52L45 48L65 40L85 46L105 36L125 28L145 34L165 20"
        stroke="currentColor"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M5 80V60L25 52L45 48L65 40L85 46L105 36L125 28L145 34L165 20V80H5Z"
        fill="url(#spark)"
      />
    </svg>
  );
}
