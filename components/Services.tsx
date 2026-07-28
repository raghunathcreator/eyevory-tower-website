interface Service {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const services: Service[] = [
  {
    title: "Brand Films & Commercials",
    description:
      "Cinematic brand stories and campaign spots built to hold attention and carry your identity.",
    icon: (
      <svg
        className="service-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <rect x="2" y="5" width="14" height="14" rx="2" />
        <path d="M16 9.5L22 6v12l-6-3.5" />
      </svg>
    ),
  },
  {
    title: "Product Explainers",
    description:
      "Clear, well-paced walkthroughs that make complex SaaS and Fintech products easy to understand.",
    icon: (
      <svg
        className="service-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <path d="M12 3l9 5-9 5-9-5 9-5z" />
        <path d="M3 13l9 5 9-5" />
      </svg>
    ),
  },
  {
    title: "Corporate Films",
    description:
      "Leadership interviews, culture films, and internal communications shot with the same craft as ads.",
    icon: (
      <svg
        className="service-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M7 9h10M7 13h6" />
      </svg>
    ),
  },
  {
    title: "Social Media Content",
    description:
      "Ongoing short-form and social content designed to keep a brand consistently present.",
    icon: (
      <svg
        className="service-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M9 12l2 2 4-4" />
      </svg>
    ),
  },
];

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="wrap">
        <div className="section-head">
          <span className="eyebrow">What We Make</span>
          <h2>
            Films built for{" "}
            <span className="accent">how your business actually talks.</span>
          </h2>
          <p>
            From a single explainer to an always-on content engine, every
            piece starts with the message, not the format.
          </p>
        </div>
        <div className="services-grid">
          {services.map((service) => (
            <div className="service-card" key={service.title}>
              {service.icon}
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
