
import { motion } from "framer-motion";
import {
  ShieldCheck,
  BadgeCheck,
  Truck,
  Headset,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";

const reasons = [
  {
    icon: ShieldCheck,
    title: "Quality You Can Trust",
    description:
      "Construction materials selected with a focus on quality and reliability.",
  },
  {
    icon: BadgeCheck,
    title: "Recognised Brands",
    description:
      "Access products from established construction material brands.",
  },
  {
    icon: Truck,
    title: "Convenient Supply",
    description:
      "Get assistance with material availability, orders and delivery enquiries.",
  },
  {
    icon: Headset,
    title: "Personal Assistance",
    description:
      "Our team can help you find suitable materials for your requirements.",
  },
];

export default function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="relative overflow-hidden bg-surface py-20 sm:py-28"
    >
      <div className="container-main mx-auto px-4 sm:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">

          {/* Image composition */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative mx-auto w-full max-w-xl"
          >
            <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-border">
              <img
                src="/image/why-choose-us.jpg"
                alt="Construction materials and building work"
                className="h-full w-full object-cover"
                loading="lazy"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/5" />

              <div className="absolute bottom-7 left-7 right-7">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-white/70">
                  Your Construction Partner
                </span>
                <h3 className="mt-2 max-w-sm text-3xl font-black leading-tight text-white sm:text-4xl">
                  Strong Materials.
                  <br />
                  Stronger Foundations.
                </h3>
              </div>
            </div>

            {/* Floating quality badge */}
            <div className="absolute -right-3 top-8 flex items-center gap-3 rounded-2xl border border-border bg-background p-4 shadow-xl sm:-right-6">
              <div className="flex size-11 items-center justify-center rounded-xl bg-brand/10 text-brand">
                <ShieldCheck size={24} />
              </div>
              <div>
                <p className="text-sm font-black text-foreground">
                  Quality First
                </p>
                <p className="mt-1 text-xs text-foreground-secondary">
                  Every project matters
                </p>
              </div>
            </div>

            <div className="absolute -bottom-5 -left-3 -z-0 size-32 rounded-full bg-brand/10 blur-3xl" />
          </motion.div>

          {/* Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand">
                <span className="h-px w-7 bg-brand" />
                Why Choose Us
              </span>

              <h2 className="mt-5 text-3xl font-black leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                More Than Materials.
                <span className="block text-brand">
                  A Partner in Every Build.
                </span>
              </h2>

              <p className="mt-5 max-w-lg text-sm leading-7 text-foreground-secondary sm:text-base">
                Every successful project starts with the right materials and
                the right support. We aim to make your construction material
                buying experience simple and convenient.
              </p>
            </motion.div>

            {/* Reasons */}
            <div className="mt-9 grid gap-5 sm:grid-cols-2">
              {reasons.map((reason, index) => {
                const Icon = reason.icon;

                return (
                  <motion.div
                    key={reason.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: index * 0.1 }}
                    className="group flex gap-3"
                  >
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                      <Icon size={19} />
                    </div>

                    <div>
                      <h3 className="text-sm font-bold text-foreground">
                        {reason.title}
                      </h3>
                      <p className="mt-1 text-xs leading-6 text-foreground-secondary">
                        {reason.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* CTA */}
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#contact"
                className="inline-flex items-center gap-3 rounded-xl bg-brand px-6 py-4 text-sm font-bold text-white transition hover:brightness-110 active:scale-[0.98]"
              >
                Discuss Your Project
                <ArrowUpRight size={17} />
              </a>

              <div className="flex items-center gap-2 text-xs font-medium text-foreground-secondary">
                <CheckCircle2 size={16} className="text-brand" />
                Here to help you build
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
