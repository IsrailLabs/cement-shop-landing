import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ShoppingCart,
  Check,
  Package,
} from "lucide-react";

import productsData from "../data/products.json";
import categoriesData from "../data/categories.json";

type Product = {
  id: string;
  category: string;
  brand: string;
  title: string;
  description: string;
  imageUrl: string;
  price?: {
    amount: number;
    currency: string;
    unit: string;
  };
  recommended?: boolean;
  inStock?: boolean;
  cementType?: string;
  grade?: string | null;
  bagWeightKg?: number;
  minOrderQty?: number;
};

type Category = {
  id: string;
  title: string;
  description?: string;
};

const products = productsData as Product[];
const categories = categoriesData as Category[];

function priceLabel(product: Product) {
  const amount = product.price?.amount || 0;

  if (!amount) return "Get latest price";

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: product.price?.currency || "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function Products() {
  const [activeCategory, setActiveCategory] = useState(
    categories[0]?.id || "cement",
  );

  const [failedImages, setFailedImages] = useState<string[]>([]);

  const selectedCategory = categories.find(
    (category) => category.id === activeCategory,
  );

  const categoryProducts = useMemo(
    () => products.filter((product) => product.category === activeCategory),
    [activeCategory],
  );

  const displayedProducts = categoryProducts.slice(0, 4);

  return (
    <section
      id="products"
      className="relative overflow-hidden bg-background py-16 sm:py-24"
    >
      <div className="container-main">
        {/* Section heading */}
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-2">
              <span className="h-[2px] w-8 bg-brand" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand">
                ALI CEMENT HOUSE
              </span>
            </div>

            <h2 className="text-3xl font-black tracking-tight text-foreground sm:text-5xl">
              Our Products
            </h2>

            <p className="mt-3 max-w-lg text-sm leading-6 text-foreground-secondary sm:text-base">
              Quality construction materials from trusted brands, all in one
              place.
            </p>
          </div>
        </div>

        {/* Category navigation */}
        <div className="mb-8 border-b border-border">
          <div className="flex gap-7 overflow-x-auto">
            {categories.map((category) => {
              const active = category.id === activeCategory;

              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`relative shrink-0 pb-4 text-sm font-semibold transition-colors ${
                    active
                      ? "text-brand"
                      : "text-foreground-secondary hover:text-foreground"
                  }`}
                >
                  {category.title}

                  {active && (
                    <motion.span
                      layoutId="product-tab-indicator"
                      className="absolute inset-x-0 bottom-0 h-[3px] rounded-full bg-brand"
                      transition={{
                        type: "spring",
                        stiffness: 350,
                        damping: 30,
                      }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category information */}
        <div className="mb-6 flex items-center justify-between gap-3">
          <div>
            <h3 className="text-xl font-bold text-foreground">
              {selectedCategory?.title || "Products"}
            </h3>
            <p className="mt-1 text-xs text-foreground-secondary">
              {categoryProducts.length} products in this category
            </p>
          </div>

          <span className="text-xs font-medium text-foreground-secondary">
            Showing {displayedProducts.length} of {categoryProducts.length}
          </span>
        </div>

        {/* Products */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4"
          >
            {displayedProducts.map((product, index) => {
              const imageFailed = failedImages.includes(product.id);

              return (
                <motion.article
                  key={product.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.06 }}
                  whileHover={{ y: -5 }}
                  className="group overflow-hidden rounded-xl border border-border bg-surface transition-shadow duration-300 hover:shadow-xl"
                >
                  {/* Image area */}
                  <div className="relative aspect-square overflow-hidden bg-background">
                    {product.imageUrl && !imageFailed ? (
                      <img
                        src={product.imageUrl}
                        alt={product.title}
                        loading="lazy"
                        onError={() =>
                          setFailedImages((previous) =>
                            previous.includes(product.id)
                              ? previous
                              : [...previous, product.id],
                          )
                        }
                        className="h-full w-full object-contain p-5 transition-transform duration-500 group-hover:scale-105 sm:p-7"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center">
                        <Package
                          size={48}
                          strokeWidth={1}
                          className="text-foreground-secondary/40"
                        />
                      </div>
                    )}

                    {product.recommended && (
                      <span className="absolute left-3 top-3 rounded-md bg-brand px-2.5 py-1 text-[10px] font-semibold text-white">
                        Featured
                      </span>
                    )}

                    <span
                      className={`absolute bottom-3 left-3 flex items-center gap-1.5 text-[10px] font-medium ${
                        product.inStock ? "text-emerald-600" : "text-red-500"
                      }`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-current" />
                      {product.inStock ? "Available" : "Out of stock"}
                    </span>
                  </div>

                  {/* Product information */}
                  <div className="p-3 sm:p-4">
                    <p className="mb-1 truncate text-[10px] font-bold uppercase tracking-wider text-brand">
                      {product.brand}
                    </p>

                    <h4 className="line-clamp-2 min-h-10 text-sm font-bold leading-5 text-foreground sm:text-base">
                      {product.title}
                    </h4>

                    <p className="mt-2 line-clamp-2 min-h-8 text-[11px] leading-4 text-foreground-secondary sm:text-xs">
                      {product.description}
                    </p>

                    {/* Specifications */}
                    <div className="mt-3 flex min-h-6 flex-wrap gap-1.5">
                      {product.cementType && (
                        <span className="rounded border border-border px-2 py-1 text-[9px] text-foreground-secondary">
                          {product.cementType}
                        </span>
                      )}

                      {product.grade && (
                        <span className="rounded border border-border px-2 py-1 text-[9px] text-foreground-secondary">
                          Grade {product.grade}
                        </span>
                      )}

                      {product.bagWeightKg && (
                        <span className="rounded border border-border px-2 py-1 text-[9px] text-foreground-secondary">
                          {product.bagWeightKg} KG
                        </span>
                      )}
                    </div>

                    {/* Price */}
                    <div className="mt-4 border-t border-border pt-3">
                      <p className="text-[10px] text-foreground-secondary">
                        Price
                      </p>
                      <p className="mt-1 text-sm font-bold text-foreground">
                        {priceLabel(product)}
                      </p>

                      <a
                        href="#contact"
                        className="
    mt-4 flex w-full items-center justify-center gap-2
    rounded-lg border px-3 py-3 text-xs font-bold
    transition-all duration-300 active:scale-[0.98]

    [data-theme='light']_&:bg-[#c92332]
    [data-theme='light']_&:text-white
    [data-theme='light']_&:border-[#c92332]
    [data-theme='light']_&:hover:bg-[#a91c29]

    [data-theme='dark']_&:bg-[#f1f1f1]
    [data-theme='dark']_&:text-[#171717]
    [data-theme='dark']_&:border-[#f1f1f1]
    [data-theme='dark']_&:hover:bg-[#d8d8d8]
  "
                      >
                        <ShoppingCart size={15} />
                        Enquire Now
                        <ArrowUpRight size={15} />
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Empty category */}
        {categoryProducts.length === 0 && (
          <div className="rounded-xl border border-border bg-surface px-5 py-16 text-center">
            <Package
              size={42}
              className="mx-auto text-foreground-secondary/40"
            />
            <h3 className="mt-4 font-bold text-foreground">
              Products coming soon
            </h3>
            <p className="mt-2 text-sm text-foreground-secondary">
              This category will be updated soon.
            </p>
          </div>
        )}

        {/* Show all */}
        {categoryProducts.length > 4 && (
          <div className="mt-10 flex justify-center">
            <a
              href={`/products?category=${encodeURIComponent(activeCategory)}`}
              className="group inline-flex items-center gap-3 rounded-lg border border-border px-7 py-3.5 text-sm font-semibold text-foreground transition hover:border-brand hover:bg-brand hover:text-white"
            >
              View All {selectedCategory?.title}
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
