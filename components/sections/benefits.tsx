import { Reveal } from "@/components/motion/reveal";
import type { Benefit } from "@/types";

interface BenefitsProps {
  benefits: Benefit[];
  label: string;
}

/** Four claims in one band under the hero: a title and one sentence each. */
export function Benefits({ benefits, label }: BenefitsProps) {
  return (
    <section aria-labelledby="benefits-title" className="wrap">
      <h2 id="benefits-title" className="sr-only">
        {label}
      </h2>
      <ul className="reasons">
        {benefits.map(({ title, description }, index) => (
          <Reveal as="li" key={title} index={index % 4} className="reason">
            <h3>{title}</h3>
            <p>{description}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
