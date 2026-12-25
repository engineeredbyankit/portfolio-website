import { services } from "@/lib/content";
import { Section } from "@/components/ui/section";

export function Services() {
  return (
    <Section id="services" title={services.title} intro={services.intro}>
      <dl>
        {services.items.map((item) => (
          <div key={item.title} className="border-t border-border py-7 md:grid md:grid-cols-[5fr_7fr] md:gap-10">
            <dt className="type-title text-[1.375rem] sm:text-2xl">{item.title}</dt>
            <dd className="mt-2.5 leading-7 text-muted-foreground md:mt-0.5">{item.text}</dd>
          </div>
        ))}
      </dl>
      <p className="border-t border-border pt-7 text-lg leading-8 font-medium">{services.sofar}</p>
    </Section>
  );
}
