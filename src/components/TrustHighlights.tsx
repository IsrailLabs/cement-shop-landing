
import { motion } from "framer-motion";
import {
  ShieldCheck,
  BadgeCheck,
  Truck,
  Headset,
  MapPin,
  Clock,
  ArrowUpRight,
  MapPinned,
} from "lucide-react";

const highlights = [
  {
    icon: ShieldCheck,
    title: "Quality Materials",
    description:
      "Construction materials selected to support strong and durable projects.",
  },
  {
    icon: BadgeCheck,
    title: "Trusted Brands",
    description:
      "Explore construction products from recognised brands and manufacturers.",
  },
  {
    icon: Truck,
    title: "Material Supply",
    description:
      "Convenient material ordering and delivery enquiries for your project.",
  },
  {
    icon: Headset,
    title: "Customer Support",
    description:
      "Get helpful guidance when choosing the right materials for your needs.",
  },
];

export default function TrustHighlights() {
  const shopAddress = "Your Shop Address, Patna, Bihar, India";

  return (
    <section className="relative overflow-hidden bg-surface py-16 sm:py-20">
      <div className="container-main mx-auto px-4 sm:px-6">

        {/* Trust heading */}
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <span className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand">
              <span className="h-px w-7 bg-brand" />
              The Ali Advantage
            </span>

            <h2 className="text-3xl font-black tracking-tight text-foreground sm:text-4xl">
              Building Trust.
              <span className="text-brand"> Building Better.</span>
            </h2>

            <p className="mt-3 text-sm leading-7 text-foreground-secondary">
              Your construction material partner, committed to quality,
              convenience and dependable customer service.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold text-foreground-secondary">
            <ShieldCheck size={17} className="text-brand" />
            Your Local Construction Partner
          </div>
        </div>

        {/* Highlight cards */}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
          {highlights.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group rounded-2xl border border-border bg-background p-4 transition-all duration-300 hover:border-brand/40 hover:shadow-xl sm:p-6"
              >
                <div className="mb-5 flex size-11 items-center justify-center rounded-xl bg-brand/10 text-brand transition-all duration-300 group-hover:bg-brand group-hover:text-white">
                  <Icon size={21} />
                </div>

                <h3 className="text-sm font-bold text-foreground sm:text-base">
                  {item.title}
                </h3>

                <p className="mt-2 text-xs leading-6 text-foreground-secondary sm:text-sm">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Address panel */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative mt-6 overflow-hidden rounded-2xl border border-border bg-background"
        >
          <div className="grid md:grid-cols-[1.3fr_0.7fr]">

            {/* Address */}
            <div className="relative p-6 sm:p-8">
              <div className="absolute -right-8 -top-8 size-40 rounded-full bg-brand/5 blur-2xl" />

              <div className="relative flex items-start gap-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand text-white">
                  <MapPin size={23} />
                </div>

                <div className="min-w-0">
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-brand">
                    Visit Our Store
                  </span>

                  <h3 className="mt-2 text-xl font-black text-foreground sm:text-2xl">
                    Find Us at ALI CEMENT HOUSE
                  </h3>

                  <p className="mt-3 max-w-lg text-sm leading-7 text-foreground-secondary">
                    {shopAddress}
                  </p>

                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(shopAddress)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand transition hover:gap-3"
                  >
                    Get Directions
                    <ArrowUpRight size={17} />
                  </a>
                </div>
              </div>
            </div>

            {/* Store information */}
            <div className="flex flex-col justify-center gap-5 border-t border-border bg-surface p-6 md:border-l md:border-t-0 sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-lg bg-brand/10 text-brand">
                  <MapPinned size={19} />
                </div>
                <div>
                  <p className="text-xs text-foreground-secondary">
                    Store Location
                  </p>
                  <p className="mt-1 text-sm font-bold text-foreground">
                    Chirudih, Balgo More, Giridih
                  </p>
                </div>
              </div>

              <div className="h-px bg-border" />

              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-lg bg-brand/10 text-brand">
                  <Clock size={19} />
                </div>
                <div>
                  <p className="text-xs text-foreground-secondary">
                    Store Timings
                  </p>
                  <p className="mt-1 text-sm font-bold text-foreground">
                    Daily 8AM - 5PM
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
