import Link from "next/link";

import FooterMenu from "components/layout/footer-menu";
import LogoSquare from "components/logo-square";
import { storefront } from "lib/shopify/fallback-data";
import { getMenu } from "lib/shopify";
import { Suspense } from "react";

export default async function Footer() {
  const currentYear = new Date().getFullYear();
  const copyrightDate = `${currentYear}`;
  const skeleton = "h-6 w-full animate-pulse rounded-sm bg-neutral-200";
  const menu = await getMenu("next-js-frontend-footer-menu");
  const copyrightName = storefront.name;

  return (
    <footer className="mt-12 border-t border-[color:rgba(125,76,58,0.16)] bg-[linear-gradient(180deg,rgba(255,255,255,0.7),rgba(125,76,58,0.08))] text-sm text-neutral-600">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 py-12 text-sm md:flex-row md:gap-12 md:px-4 min-[1320px]:px-0">
        <div className="max-w-sm">
          <Link
            className="flex items-center gap-3 text-[var(--color-text)] md:pt-1"
            href="/"
          >
            <LogoSquare size="sm" />
            <span className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--color-primary)]">
              {storefront.name}
            </span>
          </Link>
          <p className="mt-4 text-base font-medium text-[var(--color-text)]">
            {storefront.tagline}
          </p>
          <p className="mt-2 leading-6">
            Weekend-ready packs, sleep systems, and clean-water gear for hikers
            who travel light and head out early.
          </p>
        </div>
        <Suspense
          fallback={
            <div className="flex h-[188px] w-[200px] flex-col gap-2">
              <div className={skeleton} />
              <div className={skeleton} />
              <div className={skeleton} />
              <div className={skeleton} />
              <div className={skeleton} />
              <div className={skeleton} />
            </div>
          }
        >
          <FooterMenu menu={menu} />
        </Suspense>
        <div className="md:ml-auto md:max-w-xs">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--color-primary)]">
            Trail Notes
          </p>
          <p className="mt-3 leading-6">
            A compact catalog, realistic outdoor photography, and dependable
            essentials for fast weekend missions.
          </p>
          <Link
            href="/search"
            className="mt-5 inline-flex items-center justify-center rounded-full bg-[var(--color-primary)] px-5 py-3 text-sm font-medium text-white transition hover:opacity-90"
          >
            Browse the catalog
          </Link>
        </div>
      </div>
      <div className="border-t border-[color:rgba(125,76,58,0.16)] py-6 text-sm">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-1 px-4 md:flex-row md:gap-0 md:px-4 min-[1320px]:px-0">
          <p>
            &copy; {copyrightDate} {copyrightName}
            {copyrightName.length && !copyrightName.endsWith(".")
              ? "."
              : ""}{" "}
            All rights reserved.
          </p>
          <p className="md:ml-auto">
            Compact outdoor gear for quick weekends outside.
          </p>
        </div>
      </div>
    </footer>
  );
}
