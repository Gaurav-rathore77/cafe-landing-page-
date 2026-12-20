import { MenuGrid } from "@/components/menu/menu-grid";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Section } from "@/components/ui/section";

export function Menu() {
  return (
    <Section id="menu" aria-label="JP Cafe menu" className="scroll-mt-24">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>Our Menu</Eyebrow>
          <h2 className="mt-5 font-heading text-3xl leading-[1.12] tracking-tight text-espresso sm:text-4xl lg:text-[2.75rem]">
            A Taste of JP Cafe
          </h2>
          <div className="mx-auto mt-7 h-px w-16 bg-caramel" />
        </div>

        <MenuGrid />
      </Container>
    </Section>
  );
}
