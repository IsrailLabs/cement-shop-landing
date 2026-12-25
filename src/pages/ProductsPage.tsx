
import { useMemo, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import {useEffect} from "react";

import {
  Search,
  LayoutGrid,
  List,
  SlidersHorizontal,
  X,
  ArrowUpRight,
  Package,
  ShoppingBag,
  CheckCircle2,
  MessageCircle,
  RotateCcw,
  Plus,
  Minus,
} from "lucide-react";

import productsData from "../data/products.json";
import categoriesData from "../data/categories.json";

const WHATSAPP_NUMBER = "917700849894";


interface Product {
  id: string;
  category: string;
  brand: string;
  title: string;
  description: string;
  features: string[];

  rating?: number | null;
  reviewCount?: number | null;

  price?: {
    amount?: number | null;
    currency?: string;
    unit?: string;
  };

  minOrderQty?: number;
  inStock?: boolean;
  recommended?: boolean;

  imageUrl?: string;
  tags?: string[];

  cementType?: string;
  grade?: string | null;
  bagWeightKg?: number;

  steelType?: string;
  size?: string;
}


type Category = {
  id: string;
  title: string;
};

type ViewMode = "grid" | "list";

const products = productsData as unknown as Product[];
const categories = categoriesData as Category[];

/* --------------------------------
   Helpers
-------------------------------- */

const formatPrice = (product: Product) => {
  const amount = product.price?.amount || 0;

  if (amount <= 0) return "Price on request";

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: product.price?.currency || "INR",
    maximumFractionDigits: 2,
  }).format(amount);
};

const formatAmount = (amount: number, currency = "INR") => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(amount);
};

const getUnit = (unit?: string) => {
  const units: Record<string, string> = {
    per_bag: "Bag",
    per_kg: "Kg",
    per_piece: "Piece",
    per_cft: "CFT",
    per_sqft: "Sq.ft.",
  };

  return units[unit || ""] || "Unit";
};

const getSpecifications = (product: Product) =>
  [
    product.cementType,
    product.grade,
    product.bagWeightKg ? `${product.bagWeightKg} kg/bag` : "",
    product.steelType,
    product.size,
  ].filter(Boolean);

/* --------------------------------
   Product Card
-------------------------------- */

function ProductCard({
  product,
  viewMode,
}: {
  product: Product;
  viewMode: ViewMode;
}) {
  const [showOrderForm, setShowOrderForm] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [quantity, setQuantity] = useState(
    Math.max(1, product.minOrderQty || 1)
  );
  const priceAmount = Number(product.price?.amount ?? 0);

const priceUnit = getUnit(product.price?.unit ?? "");

  const minimumQty = Math.max(1, product.minOrderQty || 1);
  const specifications = getSpecifications(product);

  const productLink =
    `${window.location.origin}/product/${product.id}`;
  const amount = Number(product.price?.amount ?? 0);
  const estimatedAmount =
    amount && amount > 0
      ? amount * quantity
      : null;

  const handleOrderSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!customerName.trim() || quantity < minimumQty) return;

    const message = [
      "Hello Ali Cement House! 👋",
      "",
      "I would like to place an order.",
      "",
      "👤 CUSTOMER DETAILS",
      `Name: ${customerName.trim()}`,
      "",
      "📦 PRODUCT DETAILS",
      `Product: ${product.title}`,
      `Brand: ${product.brand}`,
      `Product ID: ${product.id}`,
      `Category: ${product.category}`,
      `Quantity: ${quantity} ${getUnit(product.price?.unit)}`,
      `Unit Price: ${formatPrice(product)}`,
      `Estimated Amount: ${
        estimatedAmount !== null
          ? formatAmount(
              estimatedAmount,
              product.price?.currency || "INR"
            )
          : "Price on request"
      }`,
      "",
      `🔗 Product Link: ${productLink}`,
      "",
      "Please confirm product availability, final price and delivery details.",
      "",
      "Thank you!"
    ].join("\n");

    const whatsappUrl =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    setShowOrderForm(false);
  };

  useEffect(()=>{
    document.title = "Products | Ali Cement House"
  },[]);

  return (
    <>
      <article
        className={`group overflow-hidden rounded-2xl border border-border bg-surface transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
          viewMode === "list"
            ? "flex flex-row"
            : "flex flex-col"
        }`}
      >
        {/* Product Image */}

        <div
          className={`relative shrink-0 overflow-hidden bg-background ${
            viewMode === "list"
              ? "h-32 w-32 sm:h-44 sm:w-52"
              : "aspect-[4/3] w-full"
          }`}
        >
          {product.imageUrl ? (
            <img
              src={product.imageUrl}
              alt={product.title}
              loading="lazy"
              className="h-full w-full object-contain p-3 transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-foreground-secondary">
              <Package size={32} strokeWidth={1.3} />
              <span className="text-xs">Product image</span>
            </div>
          )}

          {product.recommended && (
            <span className="absolute left-2 top-2 rounded-md bg-brand px-2 py-1 text-[10px] font-bold text-white">
              FEATURED
            </span>
          )}

          <span
            className={`absolute right-2 top-2 flex items-center gap-1 rounded-md px-2 py-1 text-[10px] font-semibold ${
              product.inStock === false
                ? "bg-red-500/10 text-red-500"
                : "bg-green-500/10 text-green-600"
            }`}
          >
            {product.inStock === false ? (
              "Out of stock"
            ) : (
              <>
                <CheckCircle2 size={11} />
                In stock
              </>
            )}
          </span>
        </div>

        {/* Product Information */}

        <div className="flex min-w-0 flex-1 flex-col p-3 sm:p-4">
          <div className="mb-1 flex items-center justify-between gap-2">
            <span className="truncate text-xs font-semibold uppercase tracking-wider text-brand">
              {product.brand}
            </span>

            {product.rating ? (
              <span className="shrink-0 text-xs text-foreground-secondary">
                ★ {product.rating}
              </span>
            ) : null}
          </div>

          <h3 className="line-clamp-2 text-sm font-bold text-foreground sm:text-base">
            {product.title}
          </h3>

          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-foreground-secondary">
            {product.description}
          </p>

          {/* Specifications */}

          {specifications.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {specifications.slice(0, 3).map((spec, index) => (
                <span
                  key={`${spec}-${index}`}
                  className="rounded-md border border-border bg-background px-2 py-1 text-[10px] text-foreground-secondary"
                >
                  {spec}
                </span>
              ))}
            </div>
          )}

          {/* Price and Order */}

          <div className="mt-auto pt-4">
            <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="text-[10px] text-foreground-secondary">
                  Price
                </p>

                <p className="text-sm font-bold text-foreground sm:text-base">
                  {formatPrice(product)}
                </p>

                {priceAmount > 0 && (
                  <p className="text-[10px] text-foreground-secondary">
                    Per {getUnit(priceUnit)}
                  </p>
                )}
              </div>

              <span className="text-[10px] text-foreground-secondary">
                Min. Qty: {minimumQty}
              </span>
            </div>

            {/* Enquiry Button */}

            {product.inStock === false ? (
              <button
                type="button"
                disabled
                className="flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-border bg-background px-4 py-3 text-sm font-semibold text-foreground-secondary opacity-70"
              >
                <Package size={17} />
                Currently Unavailable
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowOrderForm(true)}
                className="product-enquire-btn flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-bold transition-all duration-300 active:scale-[0.98]"
              >
                <MessageCircle size={18} />
                <span>Order Enquery</span>
                <ArrowUpRight size={16} />
              </button>
            )}
          </div>
        </div>
      </article>

      {/* --------------------------------
          Quick Order Modal
      -------------------------------- */}

      {showOrderForm && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => setShowOrderForm(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={`order-title-${product.id}`}
            onClick={(e) => e.stopPropagation()}
            className="my-auto w-full max-w-md overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl"
          >
            {/* Modal Header */}

            <div className="flex items-center justify-between border-b border-border p-4 sm:p-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-brand">
                  Quick Order
                </p>

                <h3
                  id={`order-title-${product.id}`}
                  className="mt-1 text-lg font-bold text-foreground"
                >
                  Order this product
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setShowOrderForm(false)}
                aria-label="Close order form"
                className="rounded-lg p-2 text-foreground-secondary transition hover:bg-background hover:text-foreground"
              >
                <X size={20} />
              </button>
            </div>

            <form
              onSubmit={handleOrderSubmit}
              className="space-y-5 p-4 sm:p-5"
            >
              {/* Selected Product */}

              <div className="flex items-center gap-3 rounded-xl border border-border bg-background p-3">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-surface">
                  {product.imageUrl ? (
                    <img
                      src={product.imageUrl}
                      alt={product.title}
                      className="h-full w-full object-contain p-1"
                    />
                  ) : (
                    <Package
                      size={24}
                      className="text-foreground-secondary"
                    />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-bold text-foreground">
                    {product.title}
                  </p>

                  <p className="text-xs text-foreground-secondary">
                    {product.brand}
                  </p>

                  <p className="mt-1 text-xs font-semibold text-brand">
                    {formatPrice(product)}
                  </p>
                </div>
              </div>

              {/* Customer Name */}

              <div>
                <label
                  htmlFor={`customer-name-${product.id}`}
                  className="mb-2 block text-sm font-semibold text-foreground"
                >
                  Your Name <span className="text-red-500">*</span>
                </label>

                <input
                  id={`customer-name-${product.id}`}
                  type="text"
                  autoComplete="name"
                  required
                  maxLength={80}
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-foreground-secondary/60 focus:border-brand"
                />
              </div>

              {/* Quantity */}

              <div>
                <label
                  htmlFor={`product-quantity-${product.id}`}
                  className="mb-2 block text-sm font-semibold text-foreground"
                >
                  Order Quantity <span className="text-red-500">*</span>
                </label>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((q) => Math.max(minimumQty, q - 1))
                    }
                    disabled={quantity <= minimumQty}
                    aria-label="Decrease quantity"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-background text-foreground transition hover:bg-surface disabled:opacity-40"
                  >
                    <Minus size={17} />
                  </button>

                  <input
                    id={`product-quantity-${product.id}`}
                    type="number"
                    min={minimumQty}
                    step="1"
                    required
                    value={quantity}
                    onChange={(e) => {
                      const value = Number(e.target.value);

                      if (Number.isFinite(value) && value >= minimumQty) {
                        setQuantity(Math.floor(value));
                      } else {
                        setQuantity(minimumQty);
                      }
                    }}
                    className="h-11 min-w-0 flex-1 rounded-xl border border-border bg-background px-3 text-center text-sm font-bold text-foreground outline-none focus:border-brand"
                  />

                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-background text-foreground transition hover:bg-surface"
                  >
                    <Plus size={17} />
                  </button>
                </div>

                <p className="mt-2 text-xs text-foreground-secondary">
                  Minimum order: {minimumQty}{" "}
                  {getUnit(product.price?.unit)}
                </p>
              </div>

              {/* Estimated Amount */}

              <div className="flex items-center justify-between gap-3 rounded-xl bg-background p-3">
                <span className="text-xs text-foreground-secondary">
                  Estimated amount
                </span>

                <span className="text-sm font-bold text-foreground">
                  {estimatedAmount !== null
                    ? formatAmount(
                        estimatedAmount,
                        product.price?.currency || "INR"
                      )
                    : "Price on request"}
                </span>
              </div>

              {/* WhatsApp Submit */}

              <button
                type="submit"
                disabled={
                  !customerName.trim() ||
                  quantity < minimumQty
                }
                className="product-enquire-btn flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-3.5 text-sm font-bold transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <MessageCircle size={19} />
                Continue to WhatsApp
                <ArrowUpRight size={17} />
              </button>

              <p className="text-center text-[11px] leading-relaxed text-foreground-secondary">
                Your order details will be prepared in WhatsApp.
                Review the message and press Send to submit your enquiry.
              </p>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

/* --------------------------------
   Main Products Page
-------------------------------- */

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const requestedCategory = searchParams.get("category") || "all";

  const category = categories.some(
    (item) => item.id === requestedCategory
  )
    ? requestedCategory
    : "all";

  const [search, setSearch] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("all");
  const [availability, setAvailability] = useState("all");
  const [sortBy, setSortBy] = useState("featured");
  const [viewMode, setViewMode] = useState<ViewMode>("grid");

  const brands = useMemo(
    () =>
      [
        ...new Set(
          products
            .map((product) => product.brand)
            .filter(Boolean)
        ),
      ].sort(),
    []
  );

  /* Category URL synchronization */

  const setCategory = (value: string) => {
    const params = new URLSearchParams(searchParams);

    if (value === "all") {
      params.delete("category");
    } else {
      params.set("category", value);
    }

    setSearchParams(params);
  };

  /* Filter and Sort */

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesCategory =
        category === "all" || product.category === category;

      const matchesBrand =
        selectedBrand === "all" ||
        product.brand === selectedBrand;

      const matchesAvailability =
        availability === "all" ||
        (availability === "stock" && product.inStock !== false) ||
        (availability === "unavailable" && product.inStock === false);

      const searchText = search.trim().toLowerCase();

      const matchesSearch =
        !searchText ||
        [
          product.title,
          product.brand,
          product.description,
          product.category,
          ...(product.tags || []),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase()
          .includes(searchText);

      return (
        matchesCategory &&
        matchesBrand &&
        matchesAvailability &&
        matchesSearch
      );
    });

    result = [...result].sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.title.localeCompare(b.title);

        case "price-low":
          return (a.price?.amount || 0) - (b.price?.amount || 0);

        case "price-high":
          return (b.price?.amount || 0) - (a.price?.amount || 0);

        case "featured":
        default:
          return (
            Number(Boolean(b.recommended)) -
            Number(Boolean(a.recommended))
          );
      }
    });

    return result;
  }, [
    category,
    selectedBrand,
    availability,
    search,
    sortBy,
  ]);

  /* Reset Filters */

  const resetFilters = () => {
    setCategory("all");
    setSearch("");
    setSelectedBrand("all");
    setAvailability("all");
    setSortBy("featured");
  };

  const activeCategory = categories.find(
    (item) => item.id === category
  );

  const hasActiveFilters =
    category !== "all" ||
    search !== "" ||
    selectedBrand !== "all" ||
    availability !== "all" ||
    sortBy !== "featured";

  return (
    <main className="min-h-screen bg-background text-foreground">
      <section className="container-main pb-8 pt-8 sm:pt-12">

        {/* Page Heading */}

        <div className="mb-5">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-brand">
            Our Collection
          </p>

          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight sm:text-4xl">
                Construction Products
              </h1>

              <p className="mt-2 max-w-xl text-sm text-foreground-secondary">
                Quality construction materials for every project.
                Explore our complete product collection.
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-border bg-surface px-3 py-2">
              <ShoppingBag size={17} className="text-brand" />

              <span className="text-sm font-bold tabular-nums">
                {filteredProducts.length}
              </span>

              <span className="text-xs text-foreground-secondary">
                Products
              </span>
            </div>
          </div>
        </div>

        {/* Filter Panel */}

        <div className="sticky top-0 z-30 space-y-3 border-y border-border bg-background/95 py-3 backdrop-blur-xl">

          {/* Dropdown Filters */}

          <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              aria-label="Filter by category"
              className="min-w-0 rounded-xl border border-border bg-surface px-3 py-3 text-xs text-foreground outline-none focus:border-brand sm:text-sm"
            >
              <option value="all">All Categories</option>

              {categories.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.title}
                </option>
              ))}
            </select>

            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              aria-label="Filter by brand"
              className="min-w-0 rounded-xl border border-border bg-surface px-3 py-3 text-xs text-foreground outline-none focus:border-brand sm:text-sm"
            >
              <option value="all">All Brands</option>

              {brands.map((brand) => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </select>

            <select
              value={availability}
              onChange={(e) => setAvailability(e.target.value)}
              aria-label="Filter by availability"
              className="min-w-0 rounded-xl border border-border bg-surface px-3 py-3 text-xs text-foreground outline-none focus:border-brand sm:text-sm"
            >
              <option value="all">All Availability</option>
              <option value="stock">In Stock</option>
              <option value="unavailable">Out of Stock</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort products"
              className="min-w-0 rounded-xl border border-border bg-surface px-3 py-3 text-xs text-foreground outline-none focus:border-brand sm:text-sm"
            >
              <option value="featured">Featured First</option>
              <option value="name">Name: A–Z</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>

          {/* Search and View Mode */}

          <div className="flex items-center gap-2">
            <div className="relative min-w-0 flex-1">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground-secondary"
              />

              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search products, brands..."
                className="w-full rounded-xl border border-border bg-surface py-3 pl-10 pr-3 text-sm text-foreground outline-none focus:border-brand"
              />
            </div>

            {/* View Mode */}

            <div className="flex shrink-0 items-center rounded-xl border border-border bg-surface p-1">
              <button
                type="button"
                onClick={() => setViewMode("grid")}
                aria-label="Grid view"
                aria-pressed={viewMode === "grid"}
                className={`rounded-lg p-2.5 transition ${
                  viewMode === "grid"
                    ? "bg-brand text-white"
                    : "text-foreground-secondary hover:text-foreground"
                }`}
              >
                <LayoutGrid size={18} />
              </button>

              <button
                type="button"
                onClick={() => setViewMode("list")}
                aria-label="List view"
                aria-pressed={viewMode === "list"}
                className={`rounded-lg p-2.5 transition ${
                  viewMode === "list"
                    ? "bg-brand text-white"
                    : "text-foreground-secondary hover:text-foreground"
                }`}
              >
                <List size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Results Header */}

        <div className="flex flex-wrap items-center justify-between gap-3 py-5">
          <div>
            <h2 className="text-lg font-bold sm:text-xl">
              {activeCategory?.title || "All Products"}
            </h2>

            <p className="mt-1 text-xs text-foreground-secondary">
              Showing {filteredProducts.length} products
            </p>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="flex items-center gap-1.5 text-xs font-semibold text-brand hover:underline"
            >
              <RotateCcw size={13} />
              Reset Filters
            </button>
          )}
        </div>

        {/* Product Listing */}

        {filteredProducts.length > 0 ? (
          <div
            className={
              viewMode === "grid"
                ? "grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                : "flex flex-col gap-3"
            }
          >
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                viewMode={viewMode}
              />
            ))}
          </div>
        ) : (
          <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-surface px-5 text-center">
            <div className="mb-4 rounded-2xl bg-background p-4 text-foreground-secondary">
              <SlidersHorizontal size={28} />
            </div>

            <h3 className="text-lg font-bold">
              No products found
            </h3>

            <p className="mt-2 max-w-sm text-sm text-foreground-secondary">
              Try changing your search or filter selections.
            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-bold text-white transition hover:brightness-110"
            >
              <X size={16} />
              Clear Filters
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
