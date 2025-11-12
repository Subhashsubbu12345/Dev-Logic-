const servicePillars = [
  {
    title: "Product Strategy & Discovery",
    description:
      "Collaborative workshops, customer research, and product roadmapping to align stakeholders and plan for growth.",
    outcomes: [
      "Vision & value proposition design",
      "Experience mapping & service blueprints",
      "Innovation sprints & rapid prototyping",
      "Product analytics & KPI frameworks",
    ],
  },
  {
    title: "Experience & Interface Design",
    description:
      "Immersive brand storytelling and intuitive interfaces that deliver cohesive, premium customer journeys.",
    outcomes: [
      "End-to-end UX/UI design",
      "Design systems & component libraries",
      "Accessibility & inclusivity audits",
      "Motion, micro-interactions & content design",
    ],
  },
  {
    title: "Full-Stack Engineering",
    description:
      "Modern cloud architecture, scalable APIs, and DevSecOps practices that keep your product resilient.",
    outcomes: [
      "Web & mobile app development",
      "Headless commerce & CMS platforms",
      "Cloud-native & microservices architecture",
      "DevSecOps, CI/CD & observability",
    ],
  },
  {
    title: "AI & Intelligent Automation",
    description:
      "Applied AI solutions, copilots, and workflow automation tailored to your data, governance, and customers.",
    outcomes: [
      "Conversational AI & assistants",
      "Predictive analytics & personalization",
      "Workflow automation & RPA",
      "Responsible AI frameworks & governance",
    ],
  },
];

const engagementModels = [
  {
    name: "Embedded Product Squads",
    detail:
      "Plug-and-play teams composed of product strategists, designers, and engineers that integrate with your roadmap.",
  },
  {
    name: "Managed Delivery Pods",
    detail:
      "Outcome-based delivery focused on rapid experimentation, transparent metrics, and consistent velocity.",
  },
  {
    name: "Consulting & Advisory",
    detail:
      "Technology due diligence, CTO advisory, and strategy retainers that guide pivotal decisions with confidence.",
  },
];

export default function Services() {
  return (
    <div className="py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <span className="badge-pill">Services</span>
          <h1 className="mt-6 font-display text-5xl text-brand-secondary leading-tight">
            Your partner across the complete digital product lifecycle.
          </h1>
          <p className="mt-4 text-slate-600 leading-relaxed">
            We move ideas from insight to launch to ongoing optimization. Our multidisciplinary teams
            deliver tailored solutions that are as strategic as they are beautifully engineered.
          </p>
        </div>

        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          {servicePillars.map((pillar) => (
            <div key={pillar.title} className="card-elevated p-8">
              <h2 className="font-display text-2xl text-brand-secondary">{pillar.title}</h2>
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">{pillar.description}</p>
              <ul className="mt-6 space-y-3 text-sm text-slate-600">
                {pillar.outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-brand-neutral px-4 py-3"
                  >
                    <span className="mt-0.5 text-brand-primary">◆</span>
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <section className="mt-20">
          <div className="grid gap-10 lg:grid-cols-[1fr,1.1fr] items-center">
            <div>
              <span className="badge-pill">Engagement models</span>
              <h2 className="mt-6 font-display text-4xl text-brand-secondary leading-tight">
                A flexible approach built around your ambitions.
              </h2>
              <p className="mt-4 text-slate-600 leading-relaxed">
                Every engagement is right-sized to your goals. Whether you need embedded squads or advisory
                horsepower, Dev Logic tailors processes, communication, and success measures to fit your culture.
              </p>
            </div>
            <div className="grid gap-6">
              {engagementModels.map((model) => (
                <div key={model.name} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-soft-lg">
                  <h3 className="text-lg font-semibold text-brand-secondary">{model.name}</h3>
                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">{model.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-20 rounded-3xl border border-slate-200 bg-brand-primary/10 p-12 text-center shadow-soft-gold">
          <h2 className="font-display text-3xl text-brand-secondary leading-tight">
            Co-create a roadmap that balances breakthrough innovation with pragmatic execution.
          </h2>
          <p className="mt-4 text-sm text-slate-600">
            Share your aspirations and we&apos;ll assemble the right mix of talent, process, and technology
            accelerators to bring them to life.
          </p>
          <a
            href="/contact"
            className="mt-8 inline-flex items-center justify-center gap-3 rounded-full bg-brand-primary px-10 py-3 text-sm font-semibold text-white shadow-soft-gold transition hover:-translate-y-0.5 hover:shadow-lg"
          >
            Schedule a consultation <span className="text-lg">→</span>
          </a>
        </section>
      </div>
    </div>
  );
}

