
import { motion } from "framer-motion";
import {
  ShoppingBag,
  Phone,
  ChevronRight,
  ShieldCheck,
  Handshake,
  Truck,
} from "lucide-react";

const trustItems = [
  {
    icon: ShieldCheck,
    title: "Quality",
    subtitle: "Materials",
  },
  {
    icon: Handshake,
    title: "Trusted",
    subtitle: "Brands",
  },
  {
    icon: Truck,
    title: "Construction",
    subtitle: "Supplies",
  },
];

export default function Hero() {
  return (
    <section id="hero" className="relative isolate overflow-hidden bg-background">
      <div className="relative min-h-[780px] lg:min-h-[850px]">

        {/* Storefront image */}
        <div className="absolute inset-x-0 top-0 h-[54%] overflow-hidden">
          <img
            src="/image/hero_2.png"
            alt="Ali Cement House storefront"
            className="h-full w-full object-cover object-center"
          />

          <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-background" />

          
        </div>

        {/* Bottom content background */}
        <div className="absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-b from-background/90 via-background to-background" />

        {/* Main content */}
        <div className="container-main relative z-10 flex min-h-[780px] flex-col justify-end pb-8 pt-[390px] lg:min-h-[850px] lg:pb-12 lg:pt-[400px]">
          <div className="relative max-w-4xl">

            {/* Yellow label */}
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-4 inline-flex -skew-x-6 items-center bg-amber-400 px-5 py-2 shadow-lg"
            >
              <span className="skew-x-6 text-xs font-black text-black sm:text-base">
                Your Trusted Construction Partner
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="relative z-10 text-5xl font-black leading-[0.98] tracking-[-0.055em] text-foreground sm:text-7xl lg:text-8xl"
            >
              Build Strong.
              <span className="block text-amber-400">
                Build Better.
              </span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
              className="relative z-10 mt-5 max-w-2xl text-sm leading-relaxed text-foreground-secondary sm:text-lg"
            >
              Welcome to Ali Cement House. Find quality cement,
              steel, bricks, sand and tiles for every construction project.
            </motion.p>

            <div className="mt-5 h-1 w-44 bg-gradient-to-r from-amber-400 to-transparent" />

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="relative z-20 mt-7 flex flex-wrap items-center gap-3"
            >
              <a
                href="#products"
                className="inline-flex items-center gap-3 rounded-full bg-amber-400 px-6 py-4 font-bold text-black shadow-lg shadow-amber-500/20 transition hover:scale-105 hover:bg-amber-300"
              >
                <ShoppingBag size={21} />
                Explore Products
                <ChevronRight size={21} />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-3 rounded-full border-2 border-foreground/70 px-6 py-3.5 font-semibold text-foreground transition hover:bg-foreground hover:text-background"
              >
                <Phone size={20} />
                Contact Us
              </a>
            </motion.div>

            {/* Trust features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="relative z-20 mt-9 flex flex-wrap gap-y-5"
            >
              {trustItems.map((item, index) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className={`flex items-center gap-3 pr-5 ${
                      index !== 2
                        ? "mr-5 border-r border-amber-400/80"
                        : ""
                    }`}
                  >
                    <Icon
                      size={34}
                      strokeWidth={2.5}
                      className="shrink-0 text-amber-400"
                    />
                    <div className="text-xs font-semibold leading-5 text-foreground sm:text-sm">
                      {item.title}
                      <br />
                      {item.subtitle}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* Construction material visual */}
          <div className="pointer-events-none absolute bottom-0 right-0 hidden h-[390px] w-[38%] lg:block">
            <div className="absolute bottom-0 right-0 h-32 w-full bg-gradient-to-t from-amber-900/20 to-transparent" />

            {/* Sand pile */}
            <div className="absolute -bottom-12 -right-12 h-36 w-64 rotate-[-8deg] rounded-[50%] bg-gradient-to-br from-amber-200 via-amber-500 to-amber-800 blur-[1px]" />

            {/* Bricks */}
            <div className="absolute bottom-12 right-36 flex items-end gap-1">
              {[0, 1, 2].map((row) => (
                <div key={row} className="flex flex-col gap-1">
                  {Array.from({ length: 3 - row }).map((_, i) => (
                    <div
                      key={i}
                      className="h-8 w-16 rounded-sm border border-orange-900/40 bg-gradient-to-br from-orange-400 to-red-800 shadow-md"
                    />
                  ))}
                </div>
              ))}
            </div>

            {/* Cement bag */}
            <div className="absolute bottom-24 right-8 flex h-60 w-36 -rotate-3 flex-col items-center justify-center rounded-t-xl border border-amber-900/30 bg-gradient-to-br from-amber-100 via-amber-200 to-amber-600 p-3 text-center shadow-2xl">
              <span className="text-xs font-black text-emerald-800">NUVOCO</span>
              <span className="mt-1 text-[9px] font-semibold text-slate-700">Shaping a new world</span>
              <div className="my-5 h-px w-full bg-amber-900/30" />
              <span className="text-lg font-black leading-tight text-red-800">
                DOUBLE
                <br />
                BULL
              </span>
              <span className="mt-2 text-[9px] font-bold text-slate-900">CEMENT • 50 KG</span>
            </div>

            {/* Steel rods */}
            <div className="absolute bottom-5 right-0 flex rotate-[-13deg] flex-col gap-2">
              {[0, 1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-3 w-64 rounded-full border border-slate-500 bg-gradient-to-b from-slate-300 via-slate-700 to-slate-950 shadow-lg"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
