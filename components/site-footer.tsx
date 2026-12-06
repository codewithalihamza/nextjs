import Link from "next/link";

const COPYRIGHT_YEAR = 2026;

const columns = [
  {
    title: "Product",
    links: [
      { href: "/features", label: "Features" },
      { href: "/pricing", label: "Pricing" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-zinc-950">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-2">
          <Link
            href="/"
            className="bg-linear-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-lg font-semibold text-transparent"
          >
            Nova
          </Link>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-400">
            Beautiful marketing pages that load fast and turn visitors into
            customers. Built for teams who care about design.
          </p>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <p className="text-sm font-medium text-white">{col.title}</p>
            <ul className="mt-4 space-y-3">
              {col.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-zinc-400 transition hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-zinc-500 sm:flex-row">
          <p>© {COPYRIGHT_YEAR} Nova. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/about" className="hover:text-zinc-300">
              Privacy
            </Link>
            <Link href="/about" className="hover:text-zinc-300">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}