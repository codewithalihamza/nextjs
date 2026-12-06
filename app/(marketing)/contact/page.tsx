import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { images } from "@/lib/images";

export const metadata: Metadata = {
  title: "Contact — Nova",
  description: "Get in touch with the Nova team.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Let’s build something remarkable"
        description="Tell us about your product and we’ll help you pick the right plan—or just say hello."
        image={images.contact}
        imageAlt="Person typing on a laptop in a café"
      />
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <form className="space-y-6 rounded-2xl border border-white/10 bg-white/5 p-8">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="first-name"
                    className="block text-sm font-medium text-zinc-300"
                  >
                    First name
                  </label>
                  <input
                    id="first-name"
                    name="firstName"
                    type="text"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-zinc-900/80 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500"
                    placeholder="Alex"
                  />
                </div>
                <div>
                  <label
                    htmlFor="last-name"
                    className="block text-sm font-medium text-zinc-300"
                  >
                    Last name
                  </label>
                  <input
                    id="last-name"
                    name="lastName"
                    type="text"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-zinc-900/80 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500"
                    placeholder="Kim"
                  />
                </div>
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-zinc-300"
                >
                  Work email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  className="mt-2 w-full rounded-xl border border-white/10 bg-zinc-900/80 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500"
                  placeholder="you@company.com"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-zinc-300"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-zinc-900/80 px-4 py-3 text-sm text-white placeholder:text-zinc-600 focus:border-violet-500 focus:outline-none focus:ring-1 focus:ring-violet-500"
                  placeholder="What are you launching?"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-full bg-linear-to-r from-violet-600 to-fuchsia-600 py-3.5 text-sm font-medium text-white transition hover:from-violet-500 hover:to-fuchsia-500 sm:w-auto sm:px-10"
              >
                Send message
              </button>
            </form>
          </div>
          <aside className="space-y-8 lg:col-span-2">
            <div className="overflow-hidden rounded-2xl border border-white/10">
              <Image
                src={images.collaboration}
                alt="Colleagues reviewing work on a tablet"
                width={600}
                height={400}
                className="h-auto w-full object-cover"
              />
            </div>
            <div className="text-sm text-zinc-400">
              <p className="font-medium text-white">Nova HQ</p>
              <p className="mt-2">hello@nova.example</p>
              <p>Mon–Fri, 9am–6pm PT</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}