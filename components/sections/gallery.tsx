import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Section } from "@/components/ui/section";

export function Gallery() {
  return (
    <Section
      id="gallery"
      tone="white"
      aria-label="JP Cafe photo gallery"
      className="scroll-mt-24"
    >
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <Eyebrow>A Glimpse of JP Cafe</Eyebrow>
          <h2 className="mt-5 font-heading text-3xl leading-[1.12] tracking-tight text-espresso sm:text-4xl lg:text-[2.75rem]">
            Good Food. Beautiful Spaces. Happy Moments.
          </h2>
          <div className="mx-auto mt-7 h-px w-16 bg-caramel" />
        </div>

        <div className="mt-14">
          <GalleryGrid />
        </div>
      </Container>
    </Section>
  );
}
