type Feature = string | { text: string; href: string };

const services: {
  title: string;
  subtitle: string;
  description: string;
  features: Feature[];
}[] = [
  {
    title: "private AI",
    subtitle: "for data that cannot go to outside AI",
    description:
      "AI that runs on your own hardware or private cloud, for data that cannot be sent to outside AI services. Healthcare first: patient records and clinical notes, then government records and company files.",
    features: [
      "Prototyped an on-prem AI that writes fixes for security flaws; co-inventor on the published US patent application",
      "Sovereign document-redaction system for government use",
      "Runs on your own server, with the logs kept on your side",
      "Audit trails and receipts, not just output",
      {
        text: "Kaya Editor: a tool of mine that runs entirely on your machine",
        href: "/guides/kaya-editor",
      },
    ],
  },
  {
    title: "phone answering",
    subtitle: "for small businesses that miss calls",
    description:
      "An assistant that answers the calls you cannot, in your business's name. It takes the job details and texts them to you, so you call back ready to quote.",
    features: [
      "Set up on your existing number",
      "Texts the customer so they stop calling around",
      "Asks customers for a Google review after the job",
    ],
  },
  {
    title: "funding and tenders",
    subtitle: "find the work, then read it properly",
    description:
      "Monitoring for federal funding and public tenders, filtered against what you actually do. When one is worth chasing, it reads the documents and lists the deadlines, the forms and what the bid needs.",
    features: [
      "Matched against your real capability, not keywords",
      "Every point linked to the page it came from",
      "Built by someone who has worked on federal proposals",
    ],
  },
  {
    title: "AI security testing",
    subtitle: "check the tool before you buy it",
    description:
      "Independent tests of AI security products, run on your own data before you commit to one. You see what it caught, what it missed, and how it treats your logs, so the decision rests on evidence rather than a sales demo.",
    features: [
      "Run inside your own environment, so the data stays put",
      "Written answers on who owns what the tool learns, and who can change its logs",
    ],
  },
  {
    title: "custom builds",
    subtitle: "software for a process that has rules",
    description:
      "Web applications, internal tools and AI agents, usually where the process is audited. Scoped honestly: you get told what is hard before you pay for it.",
    features: [
      "Bayesian optimisation platform for a research group",
      "Scope agreed in writing before the build starts",
    ],
  },
  {
    title: "data products",
    subtitle: "clean data you can license",
    description:
      "BayanLab gathers halal businesses, halal eateries and Muslim community events from many sources into one clean list, licensed to directories and apps.",
    features: [
      {
        text: "BayanLab: halal and Muslim community data",
        href: "https://bayanlab.com",
      },
    ],
  },
];

// Work anyone can check. Links only: this is proof, not a service.
const proof: { text: string; note?: string; href: string }[] = [
  {
    text: "Ground Truth",
    note: "catches AI making up Quran and hadith citations",
    href: "/guides/ground-truth",
  },
  {
    text: "girih-bench",
    note: "a visual model benchmark you cannot game",
    href: "/benchmarks/girih-bench",
  },
  {
    text: "Plain gh Is Hard to Beat",
    note: "a paper on what AI agents spend reading GitHub",
    href: "/papers/plain-gh-is-hard-to-beat",
  },
  { text: "all guides", href: "/guides" },
];

export default function Services() {
  return (
    <section id="services" className="px-6 md:px-12 lg:px-24 py-24 bg-beige">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-semibold mb-4">
          what I do
        </h2>
        <p className="text-warm-gray mb-12 max-w-2xl">
          Six kinds of work, with one thing in common: the system does a real
          job, follows your rules, and leaves a record somebody can check
          afterwards.
        </p>
        <div>
          {services.map((service) => (
            <div
              key={service.title}
              className="grid md:grid-cols-3 gap-4 md:gap-12 border-t border-charcoal/10 py-8"
            >
              <div>
                <h3 className="text-xl font-medium mb-1">{service.title}</h3>
                <p className="text-sage-dark text-sm font-medium">
                  {service.subtitle}
                </p>
              </div>
              <div className="md:col-span-2">
                <p className="text-warm-gray leading-relaxed mb-4">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature) => {
                    const isLink = typeof feature !== "string";
                    const text = isLink ? feature.text : feature;
                    return (
                      <li
                        key={text}
                        className="text-sm text-warm-gray flex items-start gap-2"
                      >
                        <span className="text-sage mt-0.5 shrink-0">&#10003;</span>
                        {isLink ? (
                          <a
                            href={feature.href}
                            className="text-sage-dark underline underline-offset-2 hover:text-charcoal transition-colors"
                          >
                            {text}
                          </a>
                        ) : (
                          text
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          ))}
        </div>
        <div className="border-t border-charcoal/10 pt-8">
          <h3 className="text-sm font-semibold tracking-wide mb-1">
            work you can check
          </h3>
          <p className="text-sm text-warm-gray">
            Open tools, benchmarks and papers, live now. The cheapest due
            diligence before you hire anyone.
          </p>
          <ul className="flex flex-wrap gap-x-8 gap-y-2 mt-4 text-sm">
            {proof.map((item) => (
              <li key={item.text}>
                <a
                  href={item.href}
                  className="text-sage-dark underline underline-offset-2 hover:text-charcoal transition-colors"
                >
                  {item.text}
                </a>
                {item.note && (
                  <span className="text-warm-gray"> {item.note}</span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
