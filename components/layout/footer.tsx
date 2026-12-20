import Link from "next/link";

import { Newsletter } from "@/components/sections/newsletter";
import { Container } from "@/components/ui/container";
import { siteDetails } from "@/lib/site-details";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Our Story", href: "#story" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

const menuCategories = ["Coffee", "Bakery", "Brunch", "Desserts", "Seasonal Plates"];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-espresso text-white/70">
      <div className="bg-texture pointer-events-none absolute inset-0 opacity-70" />

      <Container className="relative py-16 sm:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1.2fr] lg:gap-10">
          <div>
            <p className="font-heading text-3xl tracking-tight text-white">
              JP <span className="italic text-caramel">Cafe</span>
            </p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed">
              A neighbourhood cafe for considered coffee, thoughtful food and
              the unhurried moments in between.
            </p>
            <p className="mt-6 text-xs uppercase tracking-[0.2em] text-caramel">
              Text branding only — no logo
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-white">
              Quick Links
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="transition-colors duration-300 hover:text-caramel"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-white">
              Menu Categories
            </h3>
            <ul className="mt-5 space-y-3 text-sm">
              {menuCategories.map((category) => (
                <li key={category}>{category}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-white">
              Contact
            </h3>
            <address className="mt-5 space-y-2 text-sm not-italic leading-relaxed">
              <p>{siteDetails.address}</p>
              <p>{siteDetails.phone}</p>
              <p>{siteDetails.email}</p>
              <p className="pt-2 text-white/50">{siteDetails.hours}</p>
              <p className="text-xs text-white/40">Sample details for this concept.</p>
            </address>

            <div className="mt-6 flex flex-wrap gap-3 text-sm">
              <span
                title="Placeholder — add your Instagram profile"
                className="cursor-default rounded-full border border-white/20 px-4 py-2 transition-colors duration-300 hover:border-caramel hover:text-caramel"
              >
                Instagram
              </span>
              <span
                title="Placeholder — add your Facebook page"
                className="cursor-default rounded-full border border-white/20 px-4 py-2 transition-colors duration-300 hover:border-caramel hover:text-caramel"
              >
                Facebook
              </span>
            </div>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-10">
          <Newsletter />
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-2 py-6 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 JP Cafe. All rights reserved.</p>
          <p>A fictional cafe concept — sample content throughout.</p>
        </Container>
      </div>
    </footer>
  );
}
