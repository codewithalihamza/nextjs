import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "About — Nova",
  description: "We help teams launch marketing sites people love to browse.",
};

const values = [
  {
    title: "Design matters",
    text: "First impressions happen in seconds. We obsess over typography, spacing, and imagery.",
  },
  {
    title: "Speed is a feature",
    text: "Slow sites lose trust. Every Nova page is built for Core Web Vitals and SEO.",
  },
  {
    title: "Honest simplicity",
    text: "No bloated page builders—just clear structure you can customize and ship.",
  },
];

const team = [
  { name: "Alex Kim", role: "CEO", photo: images.avatar2 },
  { name: "Jordan Lee", role: "Design", photo: images.avatar1 },
  { name: "Sam Patel", role: "Engineering", photo: images.avatar3 },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="We believe marketing should feel human"
        description="Nova started as a weekend project: a beautiful landing page template with real photos and real copy—not lorem ipsum and gray boxes."
        image={images.aboutTeam}
        imageAlt="Diverse team working together"
      />
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-2xl font-semibold">Our story</h2>
            <p className="mt-4 leading-relaxed text-zinc-400">
              Too many startups spend weeks fighting templates that look generic.
              We packaged what works—bold heroes, social proof, feature stories,
              and strong CTAs—into pages you can launch today.
            </p>
            <p className="mt-4 leading-relaxed text-zinc-400">
              Photos throughout this site are from{" "}
              <a
                href="https://unsplash.com"
                className="text-violet-400 underline-offset-2 hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                Unsplash
              </a>
              , free for commercial use. We want your site to feel as alive as
              the teams behind it.
            </p>
          </div>
          <div className="overflow-hidden rounded-3xl border border-white/10">
            <Image
              src={images.gallery3}
              alt="Team strategy session"
              width={800}
              height={600}
              className="h-auto w-full object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>
      <section className="border-t border-white/10 bg-zinc-950/50 py-20">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-center text-3xl font-semibold">What we stand for</h2>
          <ul className="mt-14 grid gap-8 md:grid-cols-3">
            {values.map((v) => (
              <li
                key={v.title}
                className="rounded-2xl border border-white/10 p-6 text-center"
              >
                <h3 className="font-medium text-violet-300">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {v.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-6 py-20">
        <h2 className="text-center text-3xl font-semibold">Meet the team</h2>
        <ul className="mt-14 flex flex-wrap justify-center gap-10">
          {team.map((member) => (
            <li key={member.name} className="text-center">
              <Image
                src={member.photo}
                alt=""
                width={120}
                height={120}
                className="mx-auto h-28 w-28 rounded-full object-cover ring-4 ring-violet-500/30"
              />
              <p className="mt-4 font-medium">{member.name}</p>
              <p className="text-sm text-zinc-500">{member.role}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}