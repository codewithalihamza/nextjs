import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Features — Nova",
  description: "Everything you need to launch stunning marketing pages.",
};

const capabilities = [
  {
    title: "Visual storytelling",
    body: "Hero sections, galleries, and feature blocks designed around high-quality photography.",
    image: images.gallery2,
  },
  {
    title: "Performance first",
    body: "Optimized images, static generation, and fast navigations keep bounce rates low.",
    image: images.analytics,
  },
  {
    title: "Multi-page ready",
    body: "Features, pricing, about, and contact—consistent branding across your whole funnel.",
    image: images.aboutTeam,
  },
  {
    title: "Mobile perfection",
    body: "Responsive layouts that look intentional on every screen size.",
    image: images.collaboration,
  },
];

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        title="Features that make your brand shine"
        description="From the first pixel to the final CTA, Nova gives you the building blocks for a site people remember."
        image={images.launch}
        imageAlt="Team meeting in a bright office"
      />
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-8 md:grid-cols-2">
          {capabilities.map((item) => (
            <article
              key={item.title}
              className="overflow-hidden rounded-2xl border border-white/10 bg-white/5"
            >
              <div className="relative aspect-video">
                <Image
                  src={item.image}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="p-6">
                <h2 className="text-xl font-semibold">{item.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {item.body}
                </p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-16 text-center">
          <Link
            href="/pricing"
            className="inline-flex rounded-full bg-linear-to-r from-violet-600 to-fuchsia-600 px-7 py-3 text-sm font-medium text-white"
          >
            See plans & pricing
          </Link>
        </div>
      </section>
    </>
  );
}