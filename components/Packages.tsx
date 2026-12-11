// LIVE Stripe Payment Links (Multimode AI LLC). Real charges.
const STRIPE = {
  strategySession: "https://buy.stripe.com/00w28r7Mm77DbQHgMt0Fi00", // one-time $750
  sprintDeposit: "https://buy.stripe.com/6oU3cvfeO77DaMD67P0Fi01", // one-time $500 deposit
  retainerDeposit: "https://buy.stripe.com/dRm6oH8Qq0Jfg6X3ZH0Fi02", // one-time $500 deposit
};

const packages = [
  {
    title: "strategy session",
    description:
      "90 minutes. I audit your AI setup and hand you a prioritized roadmap you can act on immediately.",
    price: "$750",
    priceNote: "90 minutes and a written roadmap",
    cta: "book a session",
    href: STRIPE.strategySession,
  },
  {
    title: "AI agent sprint",
    description:
      "You have a workflow that needs to run itself. I scope, build, and deploy a custom agent.",
    price: "From $12,000",
    priceNote: "$500 deposit to start, refundable, applied to your build",
    cta: "start with a deposit",
    href: STRIPE.sprintDeposit,
  },
  {
    title: "retainer",
    description:
      "Ongoing AI engineering and strategy, monthly. I am on your team: shipping, reviewing, staying ahead.",
    price: "$6,000/mo",
    priceNote: "$500 deposit to start, refundable, applied to month one",
    cta: "apply",
    href: STRIPE.retainerDeposit,
  },
];

export default function Packages() {
  return (
    <section id="packages" className="px-6 md:px-12 lg:px-24 pb-24">
      <div className="max-w-6xl mx-auto border-t border-charcoal/10 pt-24">
        <h2 className="text-3xl md:text-4xl font-semibold mb-4">
          three ways to start
        </h2>
        <p className="text-warm-gray mb-16 max-w-2xl">
          Paid online. The deposits are refundable and count toward the work.
        </p>
        <div className="grid md:grid-cols-3 gap-12">
          {packages.map((pkg) => (
            <div
              key={pkg.title}
              className="border-t-2 border-sage pt-6 flex flex-col"
            >
              <h3 className="text-xl font-medium mb-3">{pkg.title}</h3>
              <p className="text-warm-gray leading-relaxed mb-6 flex-1">
                {pkg.description}
              </p>
              <div className="text-2xl md:text-3xl font-semibold tracking-tight tabular-nums">
                {pkg.price}
              </div>
              <p className="text-sm text-warm-gray mt-1 mb-6 md:min-h-[2.5rem]">
                {pkg.priceNote}
              </p>
              <a
                href={pkg.href}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start inline-block bg-charcoal text-cream px-8 py-4 text-sm font-medium tracking-wide hover:bg-sage-dark transition-colors duration-300"
              >
                {pkg.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
