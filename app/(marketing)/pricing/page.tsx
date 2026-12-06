import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Pricing — Nova",
  description: "Simple plans for teams of every size.",
};

const plans = [
  {
    name: "Starter",
    price: "Free",
    period: "forever",
    description: "Perfect for solo founders and side projects.",
    features: [
      "1 marketing site",
      "Unsplash imagery support",
      "Basic analytics",
      "Community support",
    ],
    highlighted: false,
  },
  {
    name: "Growth",
    price: "$29",
    period: "/month",
    description: "For teams growing traffic and leads every month.",
    features: [
      "Unlimited pages",
      "Custom domain",
      "A/B test ready layouts",
      "Priority email support",
      "Remove Nova badge",
    ],
    highlighted: true,
  },
  {
    name: "Scale",
    price: "$79",
    period: "/month",
    description: "Advanced needs, dedicated success, and SLAs.",
    features: [
      "Everything in Growth",
      "SSO & team roles",
      "Dedicated success manager",
      "99.99% uptime SLA",
    ],
    highlighted: false,
  },
];

export default function PricingPage() {
  return (
    <>
      <PageHero
        title="Pricing that grows with you"
        description="Start free, upgrade when you need more pages, support, and polish. No hidden fees."
        image={images.workspace}
        imageAlt="Modern office workspace"
      />
      <section className="mx-auto max-w-6xl px-6 py-20">
        <ul className="grid gap-8 lg:grid-cols-3">
          {plans.map((plan) => (
            <li
              key={plan.name}
              className={`flex flex-col rounded-2xl border p-8 ${
                plan.highlighted
                  ? "border-violet-500/50 bg-linear-to-b from-violet-950/80 to-zinc-950 shadow-2xl shadow-violet-900/30"
                  : "border-white/10 bg-white/5"
              }`}
            >
              <h2 className="text-lg font-medium text-violet-300">{plan.name}</h2>
              <p className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-semibold text-white">
                  {plan.price}
                </span>
                <span className="text-sm text-zinc-500">{plan.period}</span>
              </p>
              <p className="mt-3 text-sm text-zinc-400">{plan.description}</p>
              <ul className="mt-8 flex-1 space-y-3 text-sm text-zinc-300">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <span className="text-fuchsia-400">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className={`mt-8 inline-flex justify-center rounded-full py-3 text-sm font-medium ${
                  plan.highlighted
                    ? "bg-white text-zinc-900 hover:bg-zinc-200"
                    : "border border-white/20 text-white hover:bg-white/10"
                }`}
              >
                Get started
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="border-t border-white/10 py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold">All plans include</h2>
            <p className="mt-4 text-zinc-400">
              SSL, global CDN, automatic image optimization, and access to our
              library of free Unsplash-backed layouts. Upgrade or downgrade
              anytime.
            </p>
          </div>
          <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/10">
            <Image
              src={images.hero}
              alt="Happy team celebrating success"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>
    </>
  );
}