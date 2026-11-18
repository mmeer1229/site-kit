import { Placeholder } from "./placeholder";
import { ImageReveal, Reveal, Scramble } from "./fx";

export type Product = { sku: string; name: string; price: number; sizes: string; tag?: string; href?: string };

// Sample catalogue: swap in real items, prices and photos.
const sample: Product[] = [
  { sku: "SK-001", name: "Heavy Tee", price: 48, sizes: "XS–XL", tag: "Drop 01" },
  { sku: "SK-002", name: "Boxy Hoodie", price: 98, sizes: "XS–XL", tag: "Drop 01" },
  { sku: "SK-003", name: "Work Jacket", price: 165, sizes: "S–XL" },
  { sku: "SK-004", name: "Cargo Pant", price: 110, sizes: "28–36" },
  { sku: "SK-005", name: "Long Sleeve", price: 64, sizes: "XS–XL" },
  { sku: "SK-006", name: "Overshirt", price: 128, sizes: "S–XL", tag: "Sold out" },
  { sku: "SK-007", name: "Knit Beanie", price: 32, sizes: "One size" },
  { sku: "SK-008", name: "Canvas Tote", price: 28, sizes: "One size" },
];

type ShopProps = { eyebrow?: string; title?: string; blurb?: string; products?: Product[] };

// A static site has no checkout: each Buy button links to `product.href`
// (e.g. a Stripe Payment Link). It falls back to "#" while that is unset.
export function Shop({
  eyebrow = "// Collection 01",
  title = "Shop",
  blurb = "Small runs. Plain cuts. When it's gone, it's gone.",
  products = sample,
}: ShopProps) {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-28 pb-20 sm:px-6 sm:pt-32 sm:pb-28">
      <Reveal>
        <p className="font-mono text-xs tracking-[0.4em] text-brand uppercase">
          <Scramble text={eyebrow} />
        </p>
        <h1 className="mt-2 text-5xl font-bold tracking-tighter sm:text-7xl">{title}</h1>
        <p className="mt-3 max-w-md text-ash-700">{blurb}</p>
      </Reveal>

      <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4">
        {products.map(({ sku, name, price, sizes, tag, href }, i) => {
          const soldOut = tag === "Sold out";
          return (
            <Reveal as="li" key={sku} delay={(i % 4) * 0.08} className="group">
              <div className="relative overflow-hidden">
                <ImageReveal delay={(i % 4) * 0.08}>
                  <Placeholder label={sku} className="aspect-[3/4] transition-transform duration-500 group-hover:scale-[1.03]" />
                </ImageReveal>
                {tag && (
                  <span
                    className={`absolute top-2 left-2 px-2 py-0.5 font-mono text-[10px] tracking-widest uppercase ${
                      soldOut ? "bg-ash-900 text-mist-50" : "bg-brand text-mist-50"
                    }`}
                  >
                    {tag}
                  </span>
                )}
              </div>
              <div className="mt-3 flex items-baseline justify-between gap-2">
                <h2 className="font-semibold">{name}</h2>
                <p className="font-mono text-sm">${price}</p>
              </div>
              <p className="font-mono text-xs tracking-widest text-ash-500 uppercase">{sizes}</p>
              <a
                href={soldOut ? undefined : (href ?? "#")}
                aria-disabled={soldOut}
                className={`mt-3 block border py-2 text-center font-mono text-xs tracking-widest uppercase transition-colors ${
                  soldOut
                    ? "cursor-not-allowed border-ash-300 text-ash-500"
                    : "border-ash-900 hover:border-brand hover:bg-brand hover:text-mist-50"
                }`}
              >
                {soldOut ? "Sold out" : "Buy"}
              </a>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}
