import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Carousel } from "components/carousel";
import { ThreeItemGrid } from "components/grid/three-items";
import Footer from "components/layout/footer";
import { fallbackProducts, storefront } from "lib/shopify/fallback-data";

const heroProduct =
  fallbackProducts.find(
    (product) => product.handle === storefront.heroProductHandle,
  ) || fallbackProducts[0]!;

const heroPrice = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: heroProduct.priceRange.maxVariantPrice.currencyCode,
}).format(Number(heroProduct.priceRange.maxVariantPrice.amount));

export const metadata: Metadata = {
  description: storefront.subheading,
  title: storefront.headline,
  openGraph: {
    description: storefront.subheading,
    type: "website",
  },
};

export default function HomePage() {
  return (
    <>
      <section className="mx-auto max-w-(--breakpoint-2xl) px-4 pb-8 pt-6">
        <div className="overflow-hidden rounded-[2rem] border border-[color:rgba(60,110,71,0.14)] bg-white shadow-[0_30px_80px_-48px_rgba(34,34,34,0.5)]">
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="p-8 md:p-12 lg:p-14">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[var(--color-primary)]">
                {storefront.name}
              </p>
              <h1 className="mt-5 max-w-2xl text-5xl font-medium tracking-tight md:text-7xl">
                {storefront.headline}
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-neutral-700">
                {storefront.subheading}
              </p>
              <p className="mt-5 text-sm uppercase tracking-[0.24em] text-[color:rgba(34,34,34,0.65)]">
                {storefront.tagline}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={`/product/${heroProduct.handle}`}
                  className="inline-flex items-center justify-center rounded-full bg-[var(--color-primary)] px-6 py-3 text-sm font-medium text-white transition hover:opacity-90"
                >
                  Shop {heroProduct.title}
                </Link>
                <Link
                  href="/search"
                  className="inline-flex items-center justify-center rounded-full border border-[color:rgba(60,110,71,0.18)] bg-[color:rgba(122,184,229,0.12)] px-6 py-3 text-sm font-medium text-[var(--color-primary)] transition hover:border-[var(--color-primary)]"
                >
                  Browse Weekend Gear
                </Link>
              </div>
              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl bg-[color:rgba(60,110,71,0.08)] p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-primary)]">
                    Built For
                  </p>
                  <p className="mt-2 text-sm leading-6 text-neutral-700">
                    Weekend hikers chasing lighter loads and faster trail
                    starts.
                  </p>
                </div>
                <div className="rounded-2xl bg-[color:rgba(122,184,229,0.14)] p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-primary)]">
                    Gear Mix
                  </p>
                  <p className="mt-2 text-sm leading-6 text-neutral-700">
                    Compact packs, sleep systems, and clean-water essentials.
                  </p>
                </div>
                <div className="rounded-2xl bg-[color:rgba(125,76,58,0.1)] p-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-primary)]">
                    Approach
                  </p>
                  <p className="mt-2 text-sm leading-6 text-neutral-700">
                    A small, high-quality catalog focused on realistic outdoor
                    use.
                  </p>
                </div>
              </div>
            </div>
            <div
              className="relative min-h-[360px] overflow-hidden lg:min-h-full"
              style={{
                background:
                  "linear-gradient(180deg, rgba(122, 184, 229, 0.26) 0%, rgba(60, 110, 71, 0.22) 100%)",
              }}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.55),transparent_45%)]" />
              <div className="absolute inset-x-6 top-6 bottom-24 overflow-hidden rounded-[1.75rem] border border-white/60 bg-white/55 shadow-[0_24px_60px_-36px_rgba(34,34,34,0.65)] backdrop-blur-sm md:inset-x-10 md:top-10">
                <Image
                  src={heroProduct.featuredImage.url}
                  alt={heroProduct.featuredImage.altText}
                  fill
                  priority
                  sizes="(min-width: 1024px) 36vw, 100vw"
                  className="object-cover object-center"
                />
              </div>
              <div className="absolute bottom-6 left-6 right-6 rounded-[1.5rem] bg-[color:rgba(34,34,34,0.82)] px-5 py-4 text-white shadow-[0_24px_50px_-30px_rgba(34,34,34,0.9)] md:bottom-10 md:left-10 md:right-10">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-accent)]">
                  Featured Gear
                </p>
                <div className="mt-2 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-2xl font-medium">{heroProduct.title}</p>
                    <p className="mt-1 text-sm text-white/70">
                      Lightweight storage for quick trail weekends.
                    </p>
                  </div>
                  <p className="text-lg font-medium">{heroPrice}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto flex max-w-(--breakpoint-2xl) items-end justify-between gap-4 px-4 pb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-primary)]">
            Trail Picks
          </p>
          <h2 className="mt-2 text-3xl font-medium">
            Lightweight essentials for quick escapes.
          </h2>
        </div>
        <Link
          href="/search"
          className="hidden text-sm font-medium text-[var(--color-primary)] underline-offset-4 hover:underline md:inline-flex"
        >
          View all gear
        </Link>
      </section>
      <ThreeItemGrid />
      <section className="mx-auto max-w-(--breakpoint-2xl) px-4 pt-8">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-primary)]">
          Pack List
        </p>
        <h2 className="mt-2 text-3xl font-medium">
          Rotate through the weekend kit.
        </h2>
      </section>
      <Carousel />
      <Footer />
    </>
  );
}
