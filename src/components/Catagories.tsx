
import { motion } from "framer-motion";
import { ArrowUpRight, Layers3 } from "lucide-react";
import categories from "../data/categories.json";

export default function Categories() {
  return (
    <section
      id="categories"
      className="relative overflow-hidden bg-background py-20 sm:py-24"
    >
      <div className="container-main mx-auto px-4 sm:px-6">

        {/* Section heading */}
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand">
              <Layers3 size={16} />
              Explore Our Collection
            </div>

            <h2 className="text-3xl font-black tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Everything You Need
              <br />
              <span className="text-brand">To Build Better.</span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-foreground-secondary sm:text-base">
              Explore our range of construction materials, carefully
              organised to help you find the right products for every project.
            </p>
          </div>

          <a
            href="#products"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-border px-5 py-3 text-xs font-bold text-foreground transition hover:border-brand hover:text-brand"
          >
            Explore Products
            <ArrowUpRight size={16} />
          </a>
        </div>

        {/* Category cards */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-6 lg:gap-5">
          {categories.map((category: any, index: number) => (
            <motion.a
              key={category.id}
              href={`/products?category=${category.id}`}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              whileHover={{ y: -7 }}
              className={`group relative isolate min-h-[220px] overflow-hidden rounded-2xl border border-border bg-surface sm:min-h-[270px] ${
                index === 0 ? "lg:col-span-2 lg:row-span-2" : "lg:col-span-2"
              }`}
            >
              <img
                src={category.imageUrl}
                alt={category.title}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/5" />

              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
                <div className="mb-3 flex size-9 items-center justify-center rounded-lg border border-white/25 bg-white/15 text-white backdrop-blur-md">
                  <Layers3 size={17} />
                </div>

                <h3 className="text-lg font-black text-white sm:text-xl">
                  {category.title}
                </h3>

                <p className="mt-1 text-xs leading-5 text-white/75">
                  {category.description}
                </p>

                <div className="mt-4 flex items-center gap-2 text-xs font-bold text-white transition-all duration-300 group-hover:gap-3">
                  Explore Category
                  <ArrowUpRight size={15} />
                </div>
              </div>

              {category.featured && (
                <div className="absolute right-3 top-3 rounded-full border border-white/20 bg-black/35 px-3 py-1 text-[9px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
                  Featured
                </div>
              )}
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
