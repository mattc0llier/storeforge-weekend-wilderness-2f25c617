import CartModal from "components/cart/modal";
import LogoSquare from "components/logo-square";
import { storefront } from "lib/shopify/fallback-data";
import { getMenu } from "lib/shopify";
import { Menu } from "lib/shopify/types";
import Link from "next/link";
import { Suspense } from "react";
import MobileMenu from "./mobile-menu";
import Search, { SearchSkeleton } from "./search";

export async function Navbar() {
  const menu = await getMenu("next-js-frontend-header-menu");

  return (
    <nav className="relative border-b border-[color:rgba(60,110,71,0.12)] bg-white/80 p-4 backdrop-blur lg:px-6">
      <div className="block flex-none md:hidden">
        <Suspense fallback={null}>
          <MobileMenu menu={menu} />
        </Suspense>
      </div>
      <div className="flex w-full items-center">
        <div className="flex w-full md:w-1/3">
          <Link
            href="/"
            prefetch={true}
            className="mr-2 flex w-full items-center justify-center md:w-auto lg:mr-6"
          >
            <LogoSquare />
            <div className="ml-3 flex-none text-sm font-semibold uppercase tracking-[0.24em] text-[var(--color-primary)] md:hidden">
              {storefront.name}
            </div>
            <div className="ml-3 hidden flex-col md:flex">
              <span className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--color-primary)]">
                {storefront.name}
              </span>
              <span className="text-xs text-neutral-600">
                {storefront.tagline}
              </span>
            </div>
          </Link>
          {menu.length ? (
            <ul className="hidden gap-6 text-sm md:flex md:items-center">
              {menu.map((item: Menu) => (
                <li key={item.title}>
                  <Link
                    href={item.path}
                    prefetch={true}
                    className="text-neutral-600 underline-offset-4 transition hover:text-[var(--color-primary)] hover:underline"
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <div className="hidden justify-center md:flex md:w-1/3">
          <Suspense fallback={<SearchSkeleton />}>
            <Search />
          </Suspense>
        </div>
        <div className="flex justify-end md:w-1/3">
          <CartModal />
        </div>
      </div>
    </nav>
  );
}
