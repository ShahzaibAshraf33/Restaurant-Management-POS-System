import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';
import {
  ArrowRight,
  BarChart3,
  Building2,
  Check,
  ConciergeBell,
  FileText,
  LayoutGrid,
  Lock,
  Monitor,
  ShieldCheck,
  ShoppingBag,
  Timer,
  Truck,
  UserMinus,
} from 'lucide-react';
import { Reveal } from '@/components/marketing/Reveal';
import { SectionHeading } from '@/components/marketing/SectionHeading';
import { CtaBand } from '@/components/marketing/CtaBand';
import {
  CartChip,
  KdsPreview,
  OrderToast,
  PosPreview,
  ReportsPreview,
  StatChip,
} from '@/components/marketing/Previews';

const CAPABILITIES = [
  'Point of sale',
  'Kitchen display',
  'Tables & reservations',
  'Inventory & recipes',
  'Suppliers & purchasing',
  'Reports & analytics',
  'Roles & audit trail',
];

const MODULES = [
  {
    icon: Monitor,
    title: 'Point of sale',
    description:
      'Ring up orders, split bills, take card or cash payments and print receipts without leaving the counter.',
  },
  {
    icon: ConciergeBell,
    title: 'Kitchen display',
    description:
      'Tickets flow from the till straight to the kitchen screen, with live status updates for every station.',
  },
  {
    icon: LayoutGrid,
    title: 'Floor & tables',
    description:
      'Map your room, track occupancy and keep reservations and seating in sync with the order flow.',
  },
  {
    icon: ShoppingBag,
    title: 'Inventory & recipes',
    description:
      'Recipes deduct ingredients automatically, so stock levels and theoretical usage always agree.',
  },
  {
    icon: Truck,
    title: 'Suppliers & purchasing',
    description:
      'Raise purchase orders, record deliveries and keep the cost of every ingredient under control.',
  },
  {
    icon: BarChart3,
    title: 'Reports & analytics',
    description:
      'Know which dishes sell, when you are busiest and what your margins really are – per venue.',
  },
];

interface ShowcaseBlock {
  eyebrow: string;
  title: string;
  body: string;
  points: string[];
  preview: ReactNode;
  /** Sits on a rounded sage panel with the preview on the left. */
  panel?: boolean;
}

const SHOWCASE: ShowcaseBlock[] = [
  {
    eyebrow: 'At the counter',
    title: 'Take the order once. It runs itself from there.',
    body: 'The POS screen is built for the rush: big touch targets, instant search across the menu, dine-in, takeaway and delivery on the same ticket, and payment in two taps. Every completed order is printed or fired to the kitchen automatically.',
    points: [
      'Split, merge and void with a full audit trail',
      'Card, cash and other payments recorded per order',
      'Receipts print for the guest and the kitchen',
    ],
    preview: <PosPreview compact />,
  },
  {
    eyebrow: 'In the kitchen',
    title: 'Tickets land on the pass before the server turns around.',
    body: 'The kitchen display shows every open ticket with its elapsed time, so the expo knows what is cooking, what is ready and what is about to go late – without anyone shouting across the line.',
    points: [
      'Live ticket board grouped by status',
      'Elapsed timers flag slow tickets in amber',
      'Works on any screen already in the kitchen',
    ],
    preview: <KdsPreview />,
    panel: true,
  },
  {
    eyebrow: 'After service',
    title: 'Close the day knowing exactly what happened.',
    body: 'Sales by hour, payment mix, best sellers and table turn – computed for your venue only. Reports update as orders are taken, so the morning-after conversation starts from facts instead of guesses.',
    points: [
      'Net sales, covers and average ticket at a glance',
      'Best sellers and payment mix per venue',
      'Never mixed with another restaurant\u2019s numbers',
    ],
    preview: <ReportsPreview />,
  },
];

const STEPS = [
  {
    number: '01',
    title: 'Create your workspace',
    body: 'Register your restaurant and get your owner account, settings and workspace in a single step.',
  },
  {
    number: '02',
    title: 'Load your menu',
    body: 'Add categories, dishes, prices and recipes once. Everything downstream – POS, kitchen, inventory – reads from the same menu.',
  },
  {
    number: '03',
    title: 'Open service',
    body: 'Take orders on the counter, fire them to the kitchen, and watch the day come together on the dashboard.',
  },
];

const TRUST_POINTS = [
  {
    icon: ShieldCheck,
    title: 'Permission-checked requests',
    body: 'Every request is checked against the permission the signed-in employee actually holds – not against a role name.',
  },
  {
    icon: Building2,
    title: 'Venue-scoped data',
    body: 'Data is scoped to the restaurant of the signed-in account. A query cannot reach another venue\u2019s rows.',
  },
  {
    icon: UserMinus,
    title: 'Instant off-boarding',
    body: 'Deactivating an employee signs them out everywhere immediately, and every action lands in the audit log.',
  },
  {
    icon: FileText,
    title: 'Full audit trail',
    body: 'An audit log records every request that reached the API: who, what, when and how long it took.',
  },
];

const CONTAINER = 'mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8';
/** Rounded colour panel inset from the viewport edges. */
const PANEL = 'mx-2 rounded-[2rem] py-16 sm:mx-6 sm:rounded-[3rem]';
/** Keeps panel content on the page grid once the panel margin eats into it. */
const PANEL_INSET = 'sm:px-8 lg:px-8';

function PhotoTile({
  src,
  alt,
  className,
  children,
}: {
  src: string;
  alt: string;
  className: string;
  children: ReactNode;
}) {
  return (
    <figure
      className={`relative h-full overflow-hidden rounded-[2rem] shadow-stage-sm ${className}`}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/90 to-transparent p-6 pt-16 text-[15px] font-semibold text-bone-50">
        {children}
      </figcaption>
    </figure>
  );
}

export function HomePage() {
  return (
    <>
      {/* ------------------------------------------------------------------ */}
      {/* Hero                                                                */}
      {/* ------------------------------------------------------------------ */}
      <section className="relative overflow-hidden">
        <div className={`${CONTAINER} pt-14 lg:pt-[88px]`}>
          <div className="grid items-center gap-14 lg:grid-cols-[1.03fr_1fr] lg:gap-12">
            <Reveal>
              <span className="eyebrow">
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ember-400" />
                Multi-tenant by design
              </span>
              <h1 className="mt-6 font-display text-[2.6rem] font-bold leading-[1.08] text-brand-600 sm:text-6xl lg:text-[3.3rem] xl:text-[66px]">
                The restaurant platform that runs{' '}
                <em className="whitespace-nowrap border-b-2 border-ember-300 text-ember-600">
                  every venue
                </em>{' '}
                in one place.
              </h1>
              <p className="mt-7 max-w-[520px] text-lg leading-[1.66] text-ink-700/80 xl:text-[19px]">
                Point of sale, kitchen, inventory, purchasing and staff management – with strict
                separation between restaurants, so nobody ever sees another venue&apos;s numbers.
              </p>

              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link to="/register" className="btn-primary btn-lg group w-full sm:w-auto">
                  Create your workspace
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  to="/features"
                  className="btn btn-lg w-full border border-slate-200 bg-white font-semibold text-brand-600 hover:border-slate-300 hover:bg-bone-100 focus:ring-brand-500 sm:w-auto"
                >
                  Explore the features
                </Link>
              </div>

              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-700/80">
                {['No credit card', 'No setup fee', 'Ready in minutes'].map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-ember-600" />
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Photo over a sage blob, with floating product chips */}
            <Reveal delay={120}>
              <div className="relative mx-auto mb-10 max-w-xl lg:max-w-none">
                <div
                  aria-hidden="true"
                  className="absolute -right-10 -top-16 bottom-[-3rem] left-12 bg-[#c9d6c3] lg:-right-[8.75rem] lg:-top-[5.5rem] lg:left-24"
                  style={{ borderRadius: '52% 48% 46% 54% / 46% 54% 46% 54%' }}
                />
                <div className="relative overflow-hidden rounded-[2.5rem] shadow-stage">
                  <img
                    src="/img/bistro-interior.webp"
                    alt="Warm bistro dining room ready for evening service"
                    width={1200}
                    height={900}
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover lg:aspect-[1.41]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-ink-950/90 via-ink-950/20 to-transparent"
                  />
                  <div className="absolute bottom-6 left-6 right-6 sm:bottom-16 sm:left-7">
                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ember-300">
                      Tonight&rsquo;s service
                    </p>
                    <p className="mt-1.5 font-display text-lg text-bone-50 sm:text-2xl">
                      86 covers seated &middot; 3 tickets on the pass
                    </p>
                  </div>
                </div>

                <StatChip
                  icon={<Timer className="h-4 w-4" />}
                  label="Avg ticket time"
                  value="6m 12s"
                  className="absolute -left-3 -top-7 hidden sm:flex lg:-left-7"
                />
                <CartChip className="absolute -bottom-10 left-6 hidden sm:flex" />
                <OrderToast className="absolute -bottom-10 -right-2 hidden sm:flex lg:-right-6" />
              </div>
            </Reveal>
          </div>

          {/* Product-first preview */}
          <Reveal delay={100} className="relative mt-12 lg:mt-[4.5rem]">
            <PosPreview />
            <p className="mt-7 text-center text-[13px] text-ink-700/80">
              Illustrative preview of the counter screen – your venue, your menu, your prices.
            </p>
          </Reveal>
        </div>

        {/* Capability strip */}
        <div className="relative mt-16 border-y border-slate-200">
          <ul className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-center gap-x-9 gap-y-3 px-4 py-6 sm:px-6 lg:px-8">
            {CAPABILITIES.map((capability) => (
              <li
                key={capability}
                className="flex items-center gap-2.5 text-[13px] font-semibold uppercase tracking-[0.13em] text-brand-600"
              >
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ember-400" />
                {capability}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Product showcase (alternating previews)                             */}
      {/* ------------------------------------------------------------------ */}
      <Reveal className={`${CONTAINER} pb-10 pt-20 lg:pb-12 lg:pt-32`}>
        <SectionHeading
          eyebrow="One connected system"
          title="From the first order of the morning to the end-of-day report."
          lede="Every module reads the same menu, the same orders and the same permission model – so the story never changes between the counter, the kitchen and the office."
          align="center"
        />
      </Reveal>

      {SHOWCASE.map((block) => (
        <section
          key={block.eyebrow}
          className={block.panel ? `${PANEL} bg-brand-200 lg:py-20` : 'py-14 lg:py-20'}
        >
          <div
            className={`${CONTAINER} grid items-center gap-10 lg:grid-cols-2 lg:gap-[4.5rem] ${
              block.panel ? PANEL_INSET : ''
            }`}
          >
            <Reveal className={block.panel ? 'lg:order-2' : ''}>
              <p className="eyebrow">{block.eyebrow}</p>
              <h3 className="mt-5 font-display text-3xl font-bold leading-[1.13] text-brand-600 lg:text-[40px]">
                {block.title}
              </h3>
              <p className="mt-5 leading-[1.6] text-ink-700/85 lg:text-[17px]">{block.body}</p>
              <ul className="mt-6 space-y-3.5">
                {block.points.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-[15px] text-slate-800">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-100 text-ember-600">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
              <Link
                to="/features"
                className={`group mt-8 inline-flex items-center gap-2 text-[15px] font-semibold hover:text-ember-800 ${
                  block.panel ? 'text-ember-700' : 'text-ember-600'
                }`}
              >
                See all features
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </Reveal>

            <Reveal delay={120} className={block.panel ? 'lg:order-1' : ''}>
              {block.preview}
            </Reveal>
          </div>
        </section>
      ))}

      {/* ------------------------------------------------------------------ */}
      {/* Imagery / atmosphere panel                                          */}
      {/* ------------------------------------------------------------------ */}
      <section className={`${PANEL} mt-6 bg-bone-200 lg:mt-12 lg:py-32`}>
        <div className={`${CONTAINER} ${PANEL_INSET}`}>
          <Reveal className="grid items-end gap-6 lg:grid-cols-[1.7fr_1fr] lg:gap-8">
            <SectionHeading
              eyebrow="Built for service"
              title="Software that keeps up with the rhythm of the room."
              className="lg:max-w-[620px]"
            />
            <p className="leading-[1.6] text-ink-700/85 lg:text-[17px]">
              Lunch rush, Friday night, private dining, the morning stock take – the product is
              shaped around how restaurants actually work, not around how spreadsheets do.
            </p>
          </Reveal>

          <div className="mt-12 grid gap-5 md:grid-cols-[1.45fr_1fr]">
            <Reveal>
              <PhotoTile
                src="/img/dining-room.webp"
                alt="Busy restaurant dining room during service"
                className="aspect-[4/3] md:aspect-auto"
              >
                <span className="font-display text-xl font-normal sm:text-2xl">
                  The floor, the pass and the office – one source of truth.
                </span>
              </PhotoTile>
            </Reveal>

            <div className="grid gap-5">
              <Reveal delay={80}>
                <PhotoTile
                  src="/img/kitchen-prep.webp"
                  alt="Cook chopping vegetables during kitchen prep"
                  className="aspect-[1.57]"
                >
                  Recipes cost every plate before service starts.
                </PhotoTile>
              </Reveal>
              <Reveal delay={160}>
                <PhotoTile
                  src="/img/payment-counter.webp"
                  alt="Guest paying at the restaurant counter"
                  className="aspect-[1.57]"
                >
                  Card or cash, split or single – closed in two taps.
                </PhotoTile>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Modules grid                                                        */}
      {/* ------------------------------------------------------------------ */}
      <section className={`${CONTAINER} py-20 lg:py-32`}>
        <Reveal>
          <SectionHeading
            eyebrow="Everything a service needs"
            title={
              <>
                Six modules. One workspace. <br className="hidden lg:block" />
                No integration tax.
              </>
            }
            lede="Buy the whole product, not a bundle of add-ons. Each module is included in every plan and shares the same data model."
            className="lg:max-w-[700px]"
          />
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {MODULES.map((module, index) => {
            const Icon = module.icon;
            return (
              <Reveal key={module.title} delay={index * 60} as="article">
                <div className="h-full rounded-[1.75rem] border border-slate-200 bg-white p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-stage-sm">
                  <span className="flex h-[52px] w-[52px] items-center justify-center rounded-full bg-brand-100 text-brand-600">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-7 text-[19px] font-semibold text-brand-600">{module.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-700/80">
                    {module.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* How it works                                                        */}
      {/* ------------------------------------------------------------------ */}
      <section className={`${PANEL} bg-brand-200 lg:py-32`}>
        <div className={`${CONTAINER} ${PANEL_INSET}`}>
          <Reveal>
            <SectionHeading
              eyebrow="Get started"
              title="Open on the platform in an afternoon."
              lede="No implementation project, no data-entry marathon. Registering creates your restaurant, its settings and your owner account in one go."
              align="center"
            />
          </Reveal>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {STEPS.map((step, index) => (
              <Reveal key={step.number} delay={index * 90} as="article">
                <div className="h-full rounded-[1.75rem] bg-bone-50 p-8 sm:p-9">
                  <span aria-hidden="true" className="font-display text-6xl text-brand-300/70">
                    {step.number}
                  </span>
                  <h3 className="mt-8 text-xl font-semibold text-brand-600">{step.title}</h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-ink-700/90">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={150} className="mt-12 text-center">
            <Link
              to="/register"
              className="btn btn-lg group bg-brand-600 text-white hover:bg-brand-700 focus:ring-brand-500"
            >
              Start with your venue
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Access control / trust band                                         */}
      {/* ------------------------------------------------------------------ */}
      <section className="bg-ink-950">
        <div className={`${CONTAINER} grid gap-12 py-20 lg:grid-cols-2 lg:gap-[4.5rem] lg:py-32`}>
          <Reveal>
            <p className="eyebrow-dark">
              <Lock className="h-3 w-3" />
              Access control
            </p>
            <h2 className="mt-6 font-display text-3xl font-bold leading-[1.1] text-bone-50 sm:text-4xl lg:text-[42px] xl:text-[50px]">
              Access control you can actually reason about.
            </h2>
            <p className="mt-6 max-w-[480px] text-base leading-[1.7] text-brand-200 sm:text-lg">
              Job roles give everybody the right default. Custom roles let you hand out exactly the
              capabilities a colleague needs – nothing more, nothing less.
            </p>
            <Link
              to="/features"
              className="group mt-8 inline-flex items-center gap-2 font-semibold text-ember-300 hover:text-ember-200"
            >
              How permissions work
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </Reveal>

          <Reveal delay={120}>
            <ul className="space-y-4">
              {TRUST_POINTS.map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.title}
                    className="flex gap-4 rounded-3xl border border-white/10 bg-white/[0.07] p-6"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ember-300/20 text-ember-200">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="font-bold text-white">{item.title}</p>
                      <p className="mt-1.5 text-[15px] leading-relaxed text-brand-200/90">
                        {item.body}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Closing CTA                                                         */}
      {/* ------------------------------------------------------------------ */}
      <CtaBand
        title="Run your whole service on one platform."
        lede="Registering creates your restaurant, its settings and your owner account in a single step. No card, no sales call, no setup fee."
        secondaryLabel="Talk to us first"
        secondaryTo="/contact"
      />
    </>
  );
}
