import Link from "next/link";
import { Check } from "@/components/Icons";
import { PriceCalculator } from "@/components/PriceCalculator";
import { PriceCompare } from "@/components/PriceCompare";
import { ProblemFix, type Problem } from "@/components/ProblemFix";
import { CtaBand, PageHero, Questions, SectionHead } from "@/components/ui";
import { SITE_TYPES, SIZES, TRIAL_DAYS, VOLUME_RANGE, YEARLY_MONTHS, planUrl, volumeTiersInWords } from "@/lib/site";
import { faqLd } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { WP_HOST } from "@/lib/prices";
import { CARE_DEAL, CARE_FROM, careTime, dollars } from "@/lib/care";

// What every site gets, outcomes first.
const EVERY_SITE = [
  "Your own domain",
  "Email from @yourbusiness.com",
  "Set up to be found on Google",
  "A list of every customer, with their history",
  "Contact forms that reach your inbox",
  "A copy saved every night, kept for 7 days, plus weekly copies for 4 weeks",
  "Security fixes done for you",
  "No cut of your sales",
];

// What each kind of site does for you, in place of its pitch.
const PITCH: Record<string, string> = {
  website: "Get found on Google and get messages from customers.",
  bookings: "Customers book a time and pay upfront. Reminders go out for you.",
  store: "Sell online and keep every dollar, minus the card fee.",
  community: "Sell courses and run a paid members' area.",
  everything: "A store, bookings, courses and customer help on one site.",
};

const WHO = ["Small business owners", "Makers and shops", "Coaches and studios", "Course creators", "Chambers, churches and groups"];

const PROBLEMS: Problem[] = [
  {
    problem: ["Nickel-and-dimed by add-ons", "A builder plan, then a payments app, a booking app and an email service, each with its own bill."],
    fix: ["One price includes the tools", "Everything your kind of site needs is switched on when it arrives. Nothing extra to buy."],
  },
  {
    problem: ["A cut of every sale", "Some platforms take a percentage of your sales on top of the monthly fee."],
    fix: ["No cut, ever", "You pay one monthly price. The card company's normal fee is the only fee on an order."],
  },
  {
    problem: ["Not sure what size you need", "Pay for too little and the site struggles, too much and you're wasting money."],
    fix: ["Start Small, move up any time", "A bigger size starts right away and you only pay the difference for the rest of the month."],
  },
  {
    problem: ["Several sites add up fast", "Every extra site is another full-price plan."],
    fix: ["Savings from your third site", `Every site saves ${volumeTiersInWords()}.`],
  },
  {
    problem: ["Afraid of paying for something that doesn't fit", "Some hosts lock you into a year up front with no way back."],
    fix: [`${TRIAL_DAYS} days free, then 30 days to decide`, `Add a card and the first ${TRIAL_DAYS} days are free. Cancel before then and you pay nothing. After that, your first payment is still covered for 30 days.`],
  },
];

const PRICING_FAQ: [string, string][] = [
  [
    "Why does a shop cost more than a website?",
    "Shops, bookings and members' areas do more work and send more email, so they need more from the computers they run on. The price follows what the site needs.",
  ],
  [
    "Which size do I need?",
    "Start with Small. It suits most new sites. If your site gets busy, move up to Medium or Large and nothing about your site changes except the room it has.",
  ],
  [
    "What happens if I send more email than my size includes?",
    "Your everyday emails, like receipts and booking confirmations, keep sending. Newsletters to your list pause until the next month or until you move up a size.",
  ],
  ["Is there a yearly price?", `Yes. Paying yearly costs ${YEARLY_MONTHS} times the monthly price, so you get ${12 - YEARLY_MONTHS} months free.`],
  ["Do you charge a fee on sales?", "No. The card company charges its normal fee on payments, and we add nothing on top."],
  [
    "Is there a free trial?",
    `Yes. Your first website plan starts with ${TRIAL_DAYS} days free. You add a card when you start, and the plan's price starts on day ${TRIAL_DAYS + 1} unless you cancel first. It's one free trial per person.`,
  ],
  ["How do I cancel?", `From your account, any time. Cancel in the first ${TRIAL_DAYS} days and you pay nothing. Within 30 days of your first payment, you get that payment back.`],
  [
    "Can you make changes to my site for me?",
    `Yes. Care gives your website time for changes each month, from ${dollars(CARE_FROM)} a month, and one-time help to set it up or move it in. See the care page at anypress.io/care.`,
  ],
];

export function PricingPage() {
  const pitch = (t: (typeof SITE_TYPES)[number]) => PITCH[t.id];
  const everySite = (
    <section className="border-y border-line bg-paper-2">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2">
        <SectionHead left title="Included on every site." />
        <ul className="space-y-3">
          {EVERY_SITE.map((x) => (
            <li key={x} className="flex items-start gap-2.5">
              <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
              {x}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
  return (
    <>
      <JsonLd data={faqLd(PRICING_FAQ)} />
      <PageHero drawing="piggy" side="owners"
        eyebrow="Prices"
        title="One monthly price. Everything included. No cut of your sales."
        lead="Hosting, your site, booking, payments, forms, your customer list and business email are all in the price. Pick what your site needs to do; start small and grow any time."
      >
        <p className="mt-6 text-ink-soft">
          Selling websites to your own clients?{" "}
          <Link href="/sellers#tiers" className="font-semibold text-ink underline">
            See seller prices
          </Link>{" "}
          or{" "}
          <Link href="/resellers#wholesale" className="font-semibold text-ink underline">
            reseller wholesale prices
          </Link>
          .
        </p>
      </PageHero>

      <section>
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          {/* Phones get one card per kind of site; wider screens get the table. */}
          <ul className="grid gap-4 md:hidden">
            {SITE_TYPES.map((t) => (
              <li key={t.id} className="card p-5">
                <Link href={`/sites/${t.id}`} className="font-semibold hover:underline">
                  {t.name}
                </Link>
                <p className="mt-0.5 text-sm text-ink-soft">{pitch(t)}</p>
                <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                  {SIZES.map((s) => (
                    <a key={s.name} href={planUrl(t, s.name)} className="rounded-xl bg-paper-2 px-2 py-3 hover:bg-line">
                      <span className="block text-xs text-ink-soft">{s.name}</span>
                      <span className="mt-1 block">
                        <span className="font-display text-xl font-semibold">${t.from * s.times}</span>
                        <span className="text-xs text-ink-soft">/mo</span>
                      </span>
                    </a>
                  ))}
                </div>
                <a href={planUrl(t)} className="btn btn-ink mt-4 w-full !py-2.5 text-sm">
                  Start<span className="sr-only"> your {t.name.toLowerCase()} site</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="card relative overflow-x-auto max-md:hidden">
            <table className="w-full min-w-[640px] text-left">
              <caption className="sr-only">Monthly price for each kind of site and size</caption>
              <thead>
                <tr className="border-b border-line text-sm text-ink-soft">
                  <th scope="col" className="px-6 py-4 font-medium">
                    Kind of site
                  </th>
                  {SIZES.map((s) => (
                    <th key={s.name} scope="col" className="px-6 py-4 font-medium">
                      {s.name}
                    </th>
                  ))}
                  <th scope="col" className="px-6 py-4">
                    <span className="sr-only">Start</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {SITE_TYPES.map((t) => (
                  <tr key={t.id}>
                    <th scope="row" className="px-6 py-5 font-normal">
                      <Link href={`/sites/${t.id}`} className="font-semibold hover:underline">
                        {t.name}
                      </Link>
                      <span className="mt-0.5 block text-sm text-ink-soft">{pitch(t)}</span>
                    </th>
                    {SIZES.map((s) => (
                      <td key={s.name} className="px-6 py-5 whitespace-nowrap">
                        <a href={planUrl(t, s.name)} className="hover:underline" aria-label={`${t.name}, ${s.name}: $${t.from * s.times} a month`}>
                          <span className="font-display text-2xl font-semibold">${t.from * s.times}</span>
                          <span className="text-sm text-ink-soft"> /mo</span>
                        </a>
                      </td>
                    ))}
                    <td className="px-6 py-5 text-right">
                      <a href={planUrl(t)} className="btn btn-ink !px-4 !py-2 text-sm">
                        Start<span className="sr-only"> your {t.name.toLowerCase()} site</span>
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-ink-soft">Monthly prices in US dollars. Pay yearly and get {12 - YEARLY_MONTHS} months free.</p>
          {/* Black Friday (lib/deal.ts): shown only inside the deal window. The bar on every page links here. */}
          <p id="deal" className="deal-only mt-3 scroll-mt-24 rounded-xl bg-paper-2 px-4 py-3 text-sm text-pretty">
            <strong>Black Friday:</strong> start any website plan on yearly billing between Nov 27 and Nov 30, 11:59pm PT, and your first
            month of {CARE_DEAL.name} is free: {careTime(CARE_DEAL.minutes)} of changes, answered within {CARE_DEAL.answer}, and a monthly
            report. Use it by Jan 31, 2027. After you buy, add {CARE_DEAL.name} from your website&apos;s card in your account, and we
            refund your first {CARE_DEAL.name} payment. Your {TRIAL_DAYS} free days and 30 day refund on the first payment stay the same.
            Pick yearly on your plan&apos;s page.
          </p>
        </div>
      </section>

      {everySite}

      <section id="compare" className="sec soft scroll-mt-20" aria-labelledby="h-elsewhere">
        <div className="in">
          <SectionHead
            drawing="scales"
            eyebrow="side by side"
            title="What the same site costs elsewhere."
            lead="What you'd pay elsewhere for the same kind of site, before the add-ons."
            id="h-elsewhere"
          />
          <PriceCompare />
          <p className="compare-note">
            WordPress hosting starts at ${WP_HOST.price} a month for the server alone ({WP_HOST.who}), before you buy a single add-on.{" "}
            <Link href="/compare/shopify" className="underline">
              AnyPress vs Shopify
            </Link>
          </p>
        </div>
      </section>

      <section id="calculator" className="sec scroll-mt-20" aria-labelledby="h-calc">
        <div className="in">
          <SectionHead
            eyebrow="work it out"
            title="What will it cost?"
            lead={`Pick what you're building, the size and how many sites. Three or more sites save ${VOLUME_RANGE} on every one.`}
            id="h-calc"
          />
          <PriceCalculator />
        </div>
      </section>

      <section className="border-y border-line bg-paper-2">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
          <SectionHead title="What each size includes." lead="Every kind of site comes in the same three sizes." />
          <ul className="mt-10 grid gap-4 md:grid-cols-3">
            {SIZES.map((s) => (
              <li key={s.name} className="card p-6">
                <h3 className="font-display text-2xl font-semibold">{s.name}</h3>
                <p className="mt-1 text-ink-soft">{s.goodFor}</p>
                <dl className="mt-5 divide-y divide-line border-t border-line text-[15px]">
                  {[
                    ["Computing power", s.cpu],
                    ["Storage", s.storage],
                    ["Emails a month", s.emails],
                    ["AI assistant messages a month", s.assistant],
                    ["Price", s.times === 1 ? "The starting price" : `${s.times}× the starting price`],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4 py-2.5">
                      <dt className="text-ink-soft">{k}</dt>
                      <dd className="font-medium">{v}</dd>
                    </div>
                  ))}
                </dl>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ProblemFix who={WHO} items={PROBLEMS} eyebrow="why it's priced this way" title="Prices that don't surprise you later." />

      <section>
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.7fr]">
          <SectionHead left title="Price questions" />
          <Questions items={PRICING_FAQ} />
        </div>
      </section>

      <CtaBand
        title="Not sure which one?"
        body="Tell us what your business does and we'll tell you which site fits."
        href="/contact"
        label="Ask us"
      />
    </>
  );
}
