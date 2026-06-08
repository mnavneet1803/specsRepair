import { WHY_CHOOSE_US } from "@/lib/constants";
import { SectionReveal, StaggerContainer } from "@/components/motion";

interface WhyChooseUsProps {
  title?: string;
  subtitle?: string;
}

export default function WhyChooseUs({
  title = "Why Choose Us",
  subtitle = "Edmonton's trusted choice for eyeglass and frame repair.",
}: WhyChooseUsProps) {
  return (
    <section className="section section--white" id="why-choose-us">
      <div className="section-container">
        <SectionReveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Why Edmonton Chooses Us</p>
          <h2 className="section-heading mt-4">{title}</h2>
          <p className="section-subheading">{subtitle}</p>
        </SectionReveal>

        <StaggerContainer className="mt-16 grid gap-8 sm:grid-cols-2">
          {WHY_CHOOSE_US.map((item) => (
            <div
              key={item.title}
              className="card-interactive surface-card-muted p-8"
            >
              <h3 className="text-lg font-semibold text-gray-900">
                {item.title}
              </h3>
              <p className="mt-3 text-gray-600">{item.description}</p>
            </div>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
