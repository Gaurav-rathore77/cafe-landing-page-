"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

import { cn } from "@/lib/utils";

const categories = [
  "All",
  "Coffee",
  "Bakery",
  "Brunch",
  "Desserts",
  "Seasonal",
] as const;

type Category = (typeof categories)[number];

type MenuItem = {
  name: string;
  description: string;
  price: string;
  category: Exclude<Category, "All">;
  image: string;
  alt: string;
};

const items: MenuItem[] = [
  {
    name: "House Flat White",
    description: "Double espresso, silky microfoam and a whisper of caramel.",
    price: "$5.50",
    category: "Coffee",
    image: "https://images.unsplash.com/photo-1534778101976-62847782c213?q=85&w=900",
    alt: "Latte art in a freshly poured ceramic cup",
  },
  {
    name: "Single-Origin Espresso",
    description: "A rich, balanced shot with a clean and lingering finish.",
    price: "$4.00",
    category: "Coffee",
    image: "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?q=85&w=900",
    alt: "Freshly pulled espresso in a small white cup",
  },
  {
    name: "Almond Croissant",
    description: "Golden, flaky and filled with a delicate almond cream.",
    price: "$5.00",
    category: "Bakery",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=85&w=900",
    alt: "Fresh croissant dusted with icing sugar",
  },
  {
    name: "Seeded Country Loaf",
    description: "Slow-fermented bread with a crackling crust and soft crumb.",
    price: "$6.00",
    category: "Bakery",
    image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=85&w=900",
    alt: "Rustic seeded artisan bread loaves",
  },
  {
    name: "Garden Brunch Bowl",
    description: "Seasonal greens, chickpeas, avocado and herbs, beautifully plated.",
    price: "$13.50",
    category: "Brunch",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=85&w=900",
    alt: "Colourful brunch bowl with fresh vegetables and greens",
  },
  {
    name: "Citrus & Herb Salad",
    description: "Bright leaves, citrus, toasted nuts and a light house dressing.",
    price: "$12.00",
    category: "Brunch",
    image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=85&w=900",
    alt: "Fresh garden salad with citrus and herbs",
  },
  {
    name: "Salted Caramel Affogato",
    description: "Vanilla gelato, warm espresso and a ribbon of salted caramel.",
    price: "$7.50",
    category: "Desserts",
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?q=85&w=900",
    alt: "Ice cream dessert with caramel being poured over it",
  },
  {
    name: "Berry Yoghurt Pot",
    description: "Creamy yoghurt layered with fresh strawberries and honey.",
    price: "$6.50",
    category: "Desserts",
    image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?q=85&w=900",
    alt: "Glass pots of yoghurt topped with fresh strawberries",
  },
  {
    name: "Herb-Roasted Salmon",
    description: "Tender salmon with seasonal greens and a bright citrus finish.",
    price: "$17.00",
    category: "Seasonal",
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?q=85&w=900",
    alt: "Roasted salmon served with seasonal vegetables",
  },
];

export function MenuGrid() {
  const [active, setActive] = useState<Category>("All");
  const reduceMotion = useReducedMotion();

  const visible =
    active === "All" ? items : items.filter((item) => item.category === active);

  return (
    <>
      <div
        role="group"
        aria-label="Filter menu by category"
        className="mt-11 flex flex-wrap justify-center gap-2"
      >
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActive(category)}
            aria-pressed={active === category}
            className={cn(
              "rounded-full border px-4 py-2 text-[0.68rem] font-medium uppercase tracking-[0.16em] transition-all duration-300",
              active === category
                ? "border-espresso bg-espresso text-white shadow-soft"
                : "border-coffee/15 text-coffee hover:border-caramel hover:text-caramel-deep",
            )}
          >
            {category}
          </button>
        ))}
      </div>

      <p className="mt-5 text-center text-xs text-coffee/80" role="status">
        Showing {visible.length} {visible.length === 1 ? "item" : "items"}
        {active !== "All" ? ` in ${active}` : ""}
      </p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((item) => (
          <motion.article
            key={item.name}
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.35 }}
            className="group overflow-hidden rounded-card border border-coffee/10 bg-white shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-luxe"
          >
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/25 to-transparent" />
              <span className="absolute left-4 top-4 rounded-full bg-cream/90 px-3 py-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-coffee">
                {item.category}
              </span>
            </div>

            <div className="p-5 sm:p-6">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-heading text-xl text-espresso">{item.name}</h3>
                <span className="font-heading text-lg text-caramel-deep">
                  {item.price}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-coffee">
                {item.description}
              </p>
            </div>
          </motion.article>
        ))}
      </div>
    </>
  );
}
