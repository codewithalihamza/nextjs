import Image from "next/image";
import Link from "next/link";
import { images } from "@/lib/images";

const features = [
  {
    title: "Launch faster",
    description:
      "Pre-built sections and polished visuals so you ship campaigns in days, not months.",
    image: images.launch,
  },
  {
    title: "Convert more visitors",
    description:
      "Clear hierarchy, social proof, and CTAs placed where people actually click.",
    image: images.analytics,
  },
  {
    title: "Scale with confidence",
    description:
      "Next.js performance and SEO baked in—from your first visitor to your millionth.",
    image: images.collaboration,
  },
];

const testimonials = [
  {
    quote:
      "We replaced our old landing page in an afternoon. Sign-ups jumped the same week.",
    name: "Sarah Chen",
    role: "Head of Growth, Lumen",
    avatar: images.avatar1,
  },
  {
    quote:
      "Finally a site that looks as good on mobile as it does in our pitch deck.",
    name: "Marcus Webb",
    role: "Founder, Stackline",
    avatar: images.avatar2,
  },
  {
    quote:
      "The imagery and layout feel premium without hiring an agency. Huge win for our team.",
    name: "Elena Ruiz",
    role: "Marketing Director, Northwind",
    avatar: images.avatar3,
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-20 pt-16 lg:grid-cols-2 lg:gap-16 lg:pb-28 lg:pt-24">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-200">
              <span className="h-1.5 w-1.5 rounded-full bg-fuchsia-400" />
              Marketing made beautiful
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl lg:leading-[1.1]">
              Turn visitors into{" "}
              <span className="bg-linear-to-r from-violet-300 via-fuchsia-300 to-violet-300 bg-clip-text text-transparent">
                loyal customers
              </span>
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-zinc-400">
              Nova combines stunning visuals, proven page structure, and blazing
              speed—so your brand makes a unforgettable first impression.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-linear-to-r from-violet-600 to-fuchsia-600 px-7 py-3.5 text-sm font-medium text-white shadow-xl shadow-violet-600/30 transition hover:from-violet-500 hover:to-fuchsia-500"
              >
                Start free trial
              </Link>
              <Link
                href="/features"
                className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-medium text-white backdrop-blur transition hover:bg-white/10"
              >
                Explore features
              </Link>
            </div>
            <dl className="mt-14 grid grid-cols-3 gap-6 border-t border-white/10 pt-10">
              {[
                { value: "2×", label: "Faster launches" },
                { value: "40%", label: "More sign-ups" },
                { value: "99.9%", label: "Uptime" },
              ].map((stat) => (
                <div key={stat.label}>
                  <dt className="text-2xl font-semibold text-white sm:text-3xl">
                    {stat.value}
                  </dt>
                  <dd className="mt-1 text-xs text-zinc-500 sm:text-sm">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-linear-to-tr from-violet-600/40 to-fuchsia-600/30 blur-3xl" />
            <div className="relative overflow-hidden rounded-3xl border border-white/10 shadow-2xl shadow-violet-950/50">
              <Image
                src={images.hero}
                alt="Team collaborating in a modern office"
                width={1400}
                height={933}
                priority
                className="h-auto w-full object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-linear-to-t from-zinc-950/80 via-transparent to-transparent" />
              <p className="absolute bottom-4 left-4 right-4 text-sm text-zinc-300">
                Real teams, real results — photography via Unsplash
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-zinc-950/50 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-center text-sm font-medium uppercase tracking-widest text-zinc-500">
            Trusted workflows
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {[images.gallery1, images.gallery2, images.gallery3].map(
              (src, i) => (
                <div
                  key={src}
                  className="group relative aspect-4/3 overflow-hidden rounded-2xl border border-white/10"
                >
                  <Image
                    src={src}
                    alt={`Workspace highlight ${i + 1}`}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-violet-950/20 opacity-0 transition group-hover:opacity-100" />
                </div>
              ),
            )}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Built to impress at every scroll
            </h2>
            <p className="mt-4 text-zinc-400">
              Rich imagery, crisp typography, and layouts that guide the eye toward
              your offer.
            </p>
          </div>
          <ul className="mt-16 space-y-20">
            {features.map((feature, index) => (
              <li
                key={feature.title}
                className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
                  index % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className="overflow-hidden rounded-3xl border border-white/10 shadow-xl">
                  <Image
                    src={feature.image}
                    alt={feature.title}
                    width={1200}
                    height={800}
                    className="h-auto w-full object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                <div>
                  <p className="text-sm font-medium text-violet-400">
                    0{index + 1}
                  </p>
                  <h3 className="mt-2 text-2xl font-semibold">{feature.title}</h3>
                  <p className="mt-4 leading-relaxed text-zinc-400">
                    {feature.description}
                  </p>
                  <Link
                    href="/features"
                    className="mt-6 inline-flex text-sm font-medium text-fuchsia-400 hover:text-fuchsia-300"
                  >
                    Learn more →
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-white/10 bg-zinc-950/60 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-center text-3xl font-semibold tracking-tight">
            Loved by marketing teams
          </h2>
          <ul className="mt-14 grid gap-8 md:grid-cols-3">
            {testimonials.map((t) => (
              <li
                key={t.name}
                className="flex flex-col rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur"
              >
                <p className="flex-1 text-sm leading-relaxed text-zinc-300">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <Image
                    src={t.avatar}
                    alt=""
                    width={48}
                    height={48}
                    className="h-12 w-12 rounded-full object-cover ring-2 ring-violet-500/50"
                  />
                  <div>
                    <p className="text-sm font-medium text-white">{t.name}</p>
                    <p className="text-xs text-zinc-500">{t.role}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20 sm:py-28">
        <div className="relative overflow-hidden rounded-3xl border border-violet-500/30">
          <Image
            src={images.workspace}
            alt=""
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-linear-to-r from-zinc-950/95 via-zinc-950/80 to-zinc-950/50" />
          <div className="relative px-8 py-16 sm:px-16 sm:py-20">
            <h2 className="max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl">
              Ready to make your home page your best salesperson?
            </h2>
            <p className="mt-4 max-w-lg text-zinc-400">
              Join teams shipping beautiful pages this week. Start free—upgrade
              when you are ready.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/pricing"
                className="inline-flex justify-center rounded-full bg-white px-7 py-3.5 text-sm font-medium text-zinc-900 transition hover:bg-zinc-200"
              >
                View pricing
              </Link>
              <Link
                href="/contact"
                className="inline-flex justify-center rounded-full border border-white/20 px-7 py-3.5 text-sm font-medium text-white transition hover:bg-white/10"
              >
                Talk to us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}