
import { motion } from "framer-motion";
import {
  Star,
  Quote,
  ArrowUpRight,
  ShieldCheck,
} from "lucide-react";

const testimonials = [
  {
    name: "Rahul Kumar",
    location: "Balgo, Giridih",
    initials: "RK",
    role: "Homeowner",
    rating: 5,
    text: "I purchased cement and other construction materials for my home. The product quality was good, and the team helped me choose the right materials within my budget.",
  },
  {
    name: "Amit Sharma",
    location: "Chirudih, Giridih",
    initials: "AS",
    role: "Civil Contractor",
    rating: 5,
    text: "A reliable place for construction materials. The staff is helpful, product options are good, and ordering materials for my projects has been convenient.",
  },
  {
    name: "Sanjay Prasad",
    location: "Balia,Giridih",
    initials: "SP",
    role: "Home Builder",
    rating: 5,
    text: "Good customer support and a smooth buying experience. I appreciate the guidance they provide when selecting materials for construction work.",
  },
];

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-background py-20 sm:py-24"
    >
      <div className="container-main relative mx-auto px-4 sm:px-6">

        {/* Heading */}
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-brand"
          >
            <ShieldCheck size={14} />
            Customer Experiences
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-black tracking-tight text-foreground sm:text-4xl lg:text-5xl"
          >
            Trust Built on
            <span className="text-brand"> Every Purchase.</span>
          </motion.h2>

          <p className="mt-5 text-sm leading-7 text-foreground-secondary sm:text-base">
            Every construction project matters. See what customers say about
            their experience with Ali Cement House.
          </p>
        </div>

        {/* Testimonials */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.article
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              whileHover={{ y: -7 }}
              className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface p-6 transition-shadow duration-300 hover:shadow-xl sm:p-7"
            >
              <Quote
                size={42}
                className="absolute right-6 top-6 text-brand/10 transition-transform duration-500 group-hover:scale-110"
              />

              {/* Rating */}
              <div className="mb-6 flex items-center gap-1">
                {Array.from({ length: item.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={15}
                    className="fill-amber-400 text-amber-400"
                  />
                ))}
                <span className="ml-2 text-xs font-semibold text-foreground-secondary">
                  {item.rating}.0
                </span>
              </div>

              {/* Review */}
              <p className="relative mb-8 flex-1 text-sm leading-7 text-foreground-secondary">
                “{item.text}”
              </p>

              {/* Customer */}
              <div className="flex items-center gap-3 border-t border-border pt-5">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-sm font-black text-brand">
                  {item.initials}
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-sm font-bold text-foreground">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs text-foreground-secondary">
                    {item.role} · {item.location}
                  </p>
                </div>

                <ArrowUpRight
                  size={18}
                  className="shrink-0 text-foreground-secondary transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-brand"
                />
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom note */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-2 text-center text-xs text-foreground-secondary">
          <ShieldCheck size={15} className="text-brand" />
          <span>Customer feedback section</span>
        </div>
      </div>
    </section>
  );
}
