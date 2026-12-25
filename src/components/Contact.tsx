
import { useMemo, useState, type FormEvent } from "react";
import {
  ShoppingCart,
  Search,
  Plus,
  Minus,
  Trash2,
  Package,
  Phone,
  MapPin,
  MessageCircle,
  ArrowRight,
  CheckCircle2,
  X,
  FileText,
  Download,
} from "lucide-react";

import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

import productsData from "../data/products.json";
import categoriesData from "../data/categories.json";

const WHATSAPP_NUMBER = "+917700849894";

type Product = {
  id: string;
  category: string;
  brand: string;
  title: string;
  description?: string;
  imageUrl?: string;
  minOrderQty?: number;
  inStock?: boolean;
  price?: {
    amount?: number;
    currency?: string;
    unit?: string;
  };
  cementType?: string;
  grade?: string;
  bagWeightKg?: number;
  steelType?: string;
  size?: string;
  features?: string[];
  tags?: string[];
};

type Category = {
  id: string;
  title: string;
  description: string;
  icon: string;
  imageUrl: string;
  featured: boolean;
};

type OrderItem = {
  product: Product;
  quantity: number;
};

const products = productsData as Product[];
const categories = categoriesData as Category[];

const getUnit = (product: Product) => {
  const units: Record<string, string> = {
    per_bag: "bags",
    per_kg: "kg",
    per_piece: "pieces",
    per_cft: "CFT",
    per_sqft: "sq.ft.",
  };

  return units[product.price?.unit || ""] || "units";
};

const getMinimum = (product: Product) =>
  Math.max(1, product.minOrderQty || 1);

const getPrice = (product: Product) => {
  const amount = product.price?.amount || 0;

  if (amount <= 0) return "Price on request";

  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: product.price?.currency || "INR",
    maximumFractionDigits: 2,
  }).format(amount);
};

const getSpecifications = (product: Product) => {
  return [
    product.cementType,
    product.grade,
    product.bagWeightKg ? `${product.bagWeightKg} kg/bag` : "",
    product.steelType,
    product.size,
  ].filter(Boolean);
};

export default function Contact() {
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedProduct, setSelectedProduct] = useState("");
  const [items, setItems] = useState<OrderItem[]>([]);
  const [showCatalogue, setShowCatalogue] = useState(false);

  const [customer, setCustomer] = useState({
    name: "",
    phone: "",
    address: "",
    note: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const filteredProducts = useMemo(() => {
    const term = search.trim().toLowerCase();

    return products.filter((product) => {
      const matchesCategory =
        category === "all" || product.category === category;

      const matchesSearch =
        !term ||
        product.title.toLowerCase().includes(term) ||
        product.brand?.toLowerCase().includes(term) ||
        product.category.toLowerCase().includes(term) ||
        product.tags?.some((tag) => tag.toLowerCase().includes(term));

      return (
        matchesCategory &&
        matchesSearch &&
        product.inStock !== false
      );
    });
  }, [category, search]);

  const selected = products.find(
    (product) => product.id === selectedProduct
  );

  const totalQuantity = items.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  const knownTotal = items.reduce((sum, item) => {
    const price = item.product.price?.amount || 0;
    return sum + price * item.quantity;
  }, 0);

  const hasUnknownPrice = items.some(
    (item) =>
      !(item.product.price?.amount && item.product.price.amount > 0)
  );

  const formattedTotal = (amount: number) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);

  const addProduct = (product: Product) => {
    const minimum = getMinimum(product);

    setItems((current) => {
      const existing = current.find(
        (item) => item.product.id === product.id
      );

      if (existing) {
        return current.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + minimum }
            : item
        );
      }

      return [...current, { product, quantity: minimum }];
    });

    setSelectedProduct("");
    setSearch("");
    setShowCatalogue(false);
    setErrors((current) => ({ ...current, items: "" }));
  };

  const changeQuantity = (id: string, amount: number) => {
    setItems((current) =>
      current.map((item) => {
        if (item.product.id !== id) return item;

        return {
          ...item,
          quantity: Math.max(
            getMinimum(item.product),
            item.quantity + amount
          ),
        };
      })
    );
  };

  const removeItem = (id: string) => {
    setItems((current) =>
      current.filter((item) => item.product.id !== id)
    );
  };

  const updateCustomer = (
    field: keyof typeof customer,
    value: string
  ) => {
    setCustomer((current) => ({ ...current, [field]: value }));
    setErrors((current) => ({ ...current, [field]: "" }));
  };

  // Generate and download order receipt
  const downloadReceipt = () => {
    const doc = new jsPDF();
    const date = new Date();
    const receiptNo = `ACH-${date.getTime()}`;

    const rows = items.map((item, index) => {
      const product = item.product;
      const price = product.price?.amount || 0;

      return [
        String(index + 1),
        product.title,
        product.brand || "-",
        `${item.quantity} ${getUnit(product)}`,
        price > 0 ? formattedTotal(price) : "On Request",
        price > 0
          ? formattedTotal(price * item.quantity)
          : "On Request",
      ];
    });

    // Header
    doc.setFillColor(190, 35, 48);
    doc.rect(0, 0, 210, 39, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(21);
    doc.text("ALI CEMENT HOUSE", 14, 17);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text("Construction Materials Order Receipt", 14, 26);

    // Receipt information
    doc.setTextColor(35, 35, 35);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.text("ORDER RECEIPT", 14, 51);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text(`Receipt No: ${receiptNo}`, 14, 60);
    doc.text(
      `Date: ${date.toLocaleDateString("en-IN")}`,
      14,
      66
    );

    // Customer details
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text("CUSTOMER DETAILS", 14, 80);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text(`Name: ${customer.name}`, 14, 88);
    doc.text(`Mobile: +91 ${customer.phone}`, 14, 94);

    const addressLines = doc.splitTextToSize(
      `Address: ${customer.address}`,
      180
    );

    doc.text(addressLines, 14, 100);

    const tableStart = 100 + addressLines.length * 5 + 8;

    // Product table
    autoTable(doc, {
      startY: tableStart,
      head: [[
        "#",
        "Product",
        "Brand",
        "Quantity",
        "Unit Price",
        "Subtotal",
      ]],
      body: rows,
      theme: "grid",
      styles: {
        font: "helvetica",
        fontSize: 7.5,
        cellPadding: 3,
        textColor: [45, 45, 45],
        overflow: "linebreak",
      },
      headStyles: {
        fillColor: [190, 35, 48],
        textColor: [255, 255, 255],
        fontStyle: "bold",
      },
      columnStyles: {
        0: { cellWidth: 9 },
        1: { cellWidth: 45 },
        2: { cellWidth: 28 },
        3: { cellWidth: 26 },
        4: { cellWidth: 35 },
        5: { cellWidth: 35 },
      },
      margin: { left: 14, right: 14 },
    });

    const finalY =
      ((doc as any).lastAutoTable?.finalY || tableStart) + 12;

    // Summary
    doc.setTextColor(35, 35, 35);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);

    doc.text("Total Products:", 14, finalY);
    doc.text(String(items.length), 196, finalY, { align: "right" });

    doc.text("Total Quantity:", 14, finalY + 7);
    doc.text(String(totalQuantity), 196, finalY + 7, {
      align: "right",
    });

    doc.setTextColor(190, 35, 48);
    doc.setFontSize(12);

    doc.text(
      hasUnknownPrice
        ? "Final Amount: Price on Request"
        : `Total Amount: ${formattedTotal(knownTotal)}`,
      14,
      finalY + 19
    );

    // Additional note
    let noteY = finalY + 34;

    if (customer.note.trim()) {
      doc.setTextColor(60, 60, 60);
      doc.setFont("helvetica", "bold");
      doc.setFontSize(9);
      doc.text("Customer Note:", 14, noteY);

      doc.setFont("helvetica", "normal");
      const noteLines = doc.splitTextToSize(
        customer.note,
        180
      );

      doc.text(noteLines, 14, noteY + 6);
      noteY += 10 + noteLines.length * 5;
    }

    doc.setTextColor(80, 80, 80);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);

    doc.text(
      "Thank you for choosing Ali Cement House.",
      14,
      noteY
    );

    doc.setFontSize(8);
    doc.text(
      "This is an order enquiry receipt, not a payment receipt.",
      14,
      noteY + 7
    );

    const filename = `Ali-Cement-House-Receipt-${receiptNo}.pdf`;

    doc.save(filename);

    return filename;
  };

  const placeOrder = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: Record<string, string> = {};

    if (items.length === 0) {
      nextErrors.items = "Please add at least one product.";
    }

    if (!customer.name.trim()) {
      nextErrors.name = "Enter your name.";
    }

    if (!/^[6-9]\d{9}$/.test(customer.phone)) {
      nextErrors.phone = "Enter a valid 10-digit mobile number.";
    }

    if (!customer.address.trim()) {
      nextErrors.address = "Enter your delivery address.";
    }

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) return;

    // Download PDF receipt
    const receiptFilename = downloadReceipt();

    // WhatsApp product details
    const itemDetails = items
      .map((item, index) => {
        const product = item.product;

        return [
          `${index + 1}. ${product.title}`,
          `   Brand: ${product.brand || "Not specified"}`,
          `   Quantity: ${item.quantity} ${getUnit(product)}`,
          `   Price: ${getPrice(product)}`,
        ].join("\n");
      })
      .join("\n\n");

    const message = [
      "*NEW ORDER - ALI CEMENT HOUSE*",
      "",
      "*CUSTOMER DETAILS*",
      `Name: ${customer.name}`,
      `Mobile: ${customer.phone}`,
      `Address: ${customer.address}`,
      "",
      "*ORDER DETAILS*",
      itemDetails,
      "",
      "*ORDER SUMMARY*",
      `Products: ${items.length}`,
      `Total Quantity: ${totalQuantity}`,
      `Estimated Amount: ${
        hasUnknownPrice
          ? "Price on request"
          : formattedTotal(knownTotal)
      }`,
      "",
      `Message: ${customer.note.trim() || "None"}`,
      "",
      "*ORDER RECEIPT*",
      `Receipt downloaded: ${receiptFilename}`,
      "",
      "Please attach the downloaded PDF order receipt to this WhatsApp message before sending.",
      "",
      "Please confirm product availability, final pricing and delivery details.",
    ].join("\n");

    const whatsappUrl =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="contact"
      className="bg-background py-16 sm:py-24"
    >
      <div className="container-main">

        {/* Heading */}
        <div className="mx-auto mb-10 max-w-xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-brand">
            <ShoppingCart size={14} />
            Order Online
          </span>

          <h2 className="mt-5 text-3xl font-black tracking-tight text-foreground sm:text-5xl">
            Place Your <span className="text-brand">Order</span>
          </h2>

          <p className="mt-3 text-sm leading-7 text-foreground-secondary">
            Choose your construction materials, add quantities
            and send your order directly to us on WhatsApp.
          </p>
        </div>

        <form
          onSubmit={placeOrder}
          className="mx-auto grid max-w-6xl items-start gap-6 lg:grid-cols-[1.25fr_0.75fr]"
        >
          {/* Products */}
          <div className="min-w-0 space-y-5">

            <div className="rounded-3xl border border-border bg-surface p-5 sm:p-7">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold text-foreground">
                    Select Materials
                  </h3>
                  <p className="mt-1 text-xs text-foreground-secondary">
                    Browse your available products.
                  </p>
                </div>

                <span className="rounded-full bg-brand/10 px-3 py-2 text-xs font-bold text-brand">
                  {products.length} Products
                </span>
              </div>

              {/* Category */}
              <div className="mt-6">
                <label className="mb-2 block text-xs font-bold text-foreground">
                  Product Category
                </label>

                <select
                  value={category}
                  onChange={(e) => {
                    setCategory(e.target.value);
                    setSelectedProduct("");
                  }}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3.5 text-sm text-foreground outline-none focus:border-brand"
                >
                  <option value="all">All Categories</option>

                  {categories.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.title}
                    </option>
                  ))}
                </select>
              </div>

              {/* Search */}
              <div className="relative mt-4">
                <Search
                  size={17}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground-secondary"
                />

                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search product or brand..."
                  className="w-full rounded-xl border border-border bg-background py-3.5 pl-11 pr-4 text-sm text-foreground outline-none focus:border-brand"
                />
              </div>

              {/* Product dropdown */}
              <div className="mt-4">
                <label className="mb-2 block text-xs font-bold text-foreground">
                  Choose Product
                </label>

                <select
                  value={selectedProduct}
                  onChange={(e) => setSelectedProduct(e.target.value)}
                  className="w-full rounded-xl border border-border bg-background px-4 py-3.5 text-sm text-foreground outline-none focus:border-brand"
                >
                  <option value="">Select a product</option>

                  {filteredProducts.map((product) => (
                    <option key={product.id} value={product.id}>
                      {product.title} — {product.brand}
                    </option>
                  ))}
                </select>

                {filteredProducts.length === 0 && (
                  <p className="mt-2 text-xs text-foreground-secondary">
                    No products found. Try another search.
                  </p>
                )}
              </div>

              {/* Product preview */}
              {selected && (
                <div className="mt-4 flex gap-4 rounded-2xl border border-brand/30 bg-brand/5 p-4">
                  <div className="flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-surface">
                    {selected.imageUrl ? (
                      <img
                        src={selected.imageUrl}
                        alt={selected.title}
                        className="size-full object-contain p-1"
                      />
                    ) : (
                      <Package
                        size={30}
                        className="text-foreground-secondary"
                      />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h4 className="text-sm font-bold text-foreground">
                      {selected.title}
                    </h4>

                    <p className="mt-1 text-xs text-foreground-secondary">
                      {selected.brand}
                    </p>

                    {getSpecifications(selected).length > 0 && (
                      <p className="mt-1 text-xs text-foreground-secondary">
                        {getSpecifications(selected).join(" • ")}
                      </p>
                    )}

                    <p className="mt-2 text-xs font-bold text-brand">
                      {getPrice(selected)}
                    </p>

                    <button
                      type="button"
                      onClick={() => addProduct(selected)}
                      className="mt-3 inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2.5 text-xs font-bold text-white transition hover:brightness-110"
                    >
                      <Plus size={15} />
                      Add to Order
                    </button>
                  </div>
                </div>
              )}

              {/* Browse catalogue */}
              <button
                type="button"
                onClick={() => setShowCatalogue((value) => !value)}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-border py-3 text-xs font-bold text-foreground transition hover:border-brand hover:text-brand"
              >
                {showCatalogue
                  ? "Hide Product Catalogue"
                  : "Browse All Products"}

                {showCatalogue ? (
                  <X size={15} />
                ) : (
                  <ArrowRight size={15} />
                )}
              </button>

              {showCatalogue && (
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {filteredProducts.map((product) => (
                    <div
                      key={product.id}
                      className="flex min-w-0 items-center gap-3 rounded-xl border border-border bg-background p-3"
                    >
                      <div className="flex size-14 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-surface">
                        {product.imageUrl ? (
                          <img
                            src={product.imageUrl}
                            alt={product.title}
                            className="size-full object-contain"
                            loading="lazy"
                          />
                        ) : (
                          <Package
                            size={22}
                            className="text-foreground-secondary"
                          />
                        )}
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-bold text-foreground">
                          {product.title}
                        </p>

                        <p className="mt-1 truncate text-[11px] text-foreground-secondary">
                          {product.brand}
                        </p>

                        <p className="mt-1 text-[11px] font-semibold text-brand">
                          {getPrice(product)}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => addProduct(product)}
                        className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand text-white"
                        aria-label={`Add ${product.title}`}
                      >
                        <Plus size={17} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Order summary */}
            <div className="rounded-3xl border border-border bg-surface p-5 sm:p-7">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-foreground">
                    Your Order
                  </h3>
                  <p className="mt-1 text-xs text-foreground-secondary">
                    Review your products and quantities.
                  </p>
                </div>

                <ShoppingCart size={21} className="text-brand" />
              </div>

              {items.length === 0 ? (
                <div className="mt-5 rounded-2xl border border-dashed border-border bg-background px-4 py-9 text-center">
                  <ShoppingCart
                    size={30}
                    className="mx-auto text-foreground-secondary"
                  />

                  <p className="mt-3 text-sm font-semibold text-foreground">
                    No products added yet
                  </p>

                  <p className="mt-1 text-xs text-foreground-secondary">
                    Select a product above to start your order.
                  </p>
                </div>
              ) : (
                <div className="mt-5 space-y-3">
                  {items.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex items-center gap-3 rounded-xl border border-border bg-background p-3"
                    >
                      <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-surface">
                        <Package
                          size={20}
                          className="text-foreground-secondary"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-bold text-foreground">
                          {item.product.title}
                        </p>

                        <p className="mt-1 text-[11px] text-foreground-secondary">
                          {item.quantity} {getUnit(item.product)}
                        </p>
                      </div>

                      <div className="flex shrink-0 items-center gap-1">
                        <button
                          type="button"
                          disabled={
                            item.quantity <= getMinimum(item.product)
                          }
                          onClick={() =>
                            changeQuantity(item.product.id, -1)
                          }
                          className="flex size-8 items-center justify-center rounded-lg border border-border text-foreground disabled:opacity-30"
                        >
                          <Minus size={13} />
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            changeQuantity(item.product.id, 1)
                          }
                          className="flex size-8 items-center justify-center rounded-lg border border-border text-foreground"
                        >
                          <Plus size={13} />
                        </button>

                        <button
                          type="button"
                          onClick={() => removeItem(item.product.id)}
                          className="ml-1 flex size-8 items-center justify-center rounded-lg text-foreground-secondary hover:bg-red-500/10 hover:text-red-500"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  ))}

                  <div className="border-t border-border pt-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-foreground-secondary">
                        Total products
                      </span>

                      <strong className="text-foreground">
                        {items.length}
                      </strong>
                    </div>

                    <div className="mt-2 flex justify-between text-sm">
                      <span className="text-foreground-secondary">
                        Total quantity
                      </span>

                      <strong className="text-foreground">
                        {totalQuantity}
                      </strong>
                    </div>

                    <div className="mt-3 flex justify-between gap-3">
                      <span className="text-sm font-bold text-foreground">
                        Estimated total
                      </span>

                      <strong className="text-sm font-black text-brand">
                        {hasUnknownPrice
                          ? "Price on request"
                          : formattedTotal(knownTotal)}
                      </strong>
                    </div>
                  </div>
                </div>
              )}

              {errors.items && (
                <p className="mt-3 text-xs text-red-500">
                  {errors.items}
                </p>
              )}
            </div>
          </div>

          {/* Customer details */}
          <div className="space-y-5 lg:sticky lg:top-24">
            <div className="rounded-3xl border border-border bg-surface p-5 sm:p-7">
              <h3 className="text-lg font-bold text-foreground">
                Delivery Details
              </h3>

              <p className="mt-1 text-xs text-foreground-secondary">
                Enter your details to complete your enquiry.
              </p>

              <div className="mt-6 space-y-4">

                {/* Name */}
                <div>
                  <label className="mb-2 block text-xs font-bold text-foreground">
                    Your Name *
                  </label>

                  <input
                    value={customer.name}
                    onChange={(e) =>
                      updateCustomer("name", e.target.value)
                    }
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-border bg-background px-4 py-3.5 text-sm text-foreground outline-none focus:border-brand"
                  />

                  {errors.name && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label className="mb-2 block text-xs font-bold text-foreground">
                    Mobile Number *
                  </label>

                  <div className="relative">
                    <Phone
                      size={16}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground-secondary"
                    />

                    <span className="absolute left-11 top-1/2 -translate-y-1/2 border-r border-border pr-2 text-sm text-foreground-secondary">
                      +91
                    </span>

                    <input
                      type="tel"
                      inputMode="numeric"
                      maxLength={10}
                      value={customer.phone}
                      onChange={(e) =>
                        updateCustomer(
                          "phone",
                          e.target.value.replace(/\D/g, "").slice(0, 10)
                        )
                      }
                      placeholder="10-digit mobile number"
                      className="w-full rounded-xl border border-border bg-background py-3.5 pl-[78px] pr-4 text-sm text-foreground outline-none focus:border-brand"
                    />
                  </div>

                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* Address */}
                <div>
                  <label className="mb-2 block text-xs font-bold text-foreground">
                    Delivery Address *
                  </label>

                  <div className="relative">
                    <MapPin
                      size={16}
                      className="absolute left-4 top-4 text-foreground-secondary"
                    />

                    <textarea
                      rows={3}
                      value={customer.address}
                      onChange={(e) =>
                        updateCustomer("address", e.target.value)
                      }
                      placeholder="Village, area, city and PIN code"
                      className="w-full resize-none rounded-xl border border-border bg-background py-3.5 pl-11 pr-4 text-sm text-foreground outline-none focus:border-brand"
                    />
                  </div>

                  {errors.address && (
                    <p className="mt-1 text-xs text-red-500">
                      {errors.address}
                    </p>
                  )}
                </div>

                {/* Note */}
                <div>
                  <label className="mb-2 block text-xs font-bold text-foreground">
                    Additional Note
                    <span className="ml-1 font-normal text-foreground-secondary">
                      (Optional)
                    </span>
                  </label>

                  <textarea
                    rows={2}
                    value={customer.note}
                    onChange={(e) =>
                      updateCustomer("note", e.target.value)
                    }
                    placeholder="Any special requirements?"
                    className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3.5 text-sm text-foreground outline-none focus:border-brand"
                  />
                </div>
              </div>

              {/* Receipt information */}
              <div className="mt-5 flex gap-3 rounded-xl border border-brand/20 bg-brand/5 p-3">
                <FileText
                  size={20}
                  className="shrink-0 text-brand"
                />

                <div>
                  <p className="text-xs font-bold text-foreground">
                    PDF Order Receipt
                  </p>

                  <p className="mt-1 text-[11px] leading-5 text-foreground-secondary">
                    Your receipt will automatically download when
                    you place the order.
                  </p>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-5 py-4 text-sm font-bold text-white shadow-lg shadow-brand/20 transition hover:brightness-110 active:scale-[0.98]"
              >
                <Download size={18} />
                Download Receipt & WhatsApp
                <ArrowRight size={17} />
              </button>

              <p className="mt-3 text-center text-[11px] leading-5 text-foreground-secondary">
                After downloading, WhatsApp opens with your order.
                Attach the PDF receipt manually and press Send.
              </p>
            </div>

            {/* Information */}
            <div className="rounded-2xl border border-border bg-surface p-4">
              <div className="flex items-center gap-3">
                <CheckCircle2
                  size={22}
                  className="shrink-0 text-brand"
                />

                <div>
                  <p className="text-xs font-bold text-foreground">
                    Simple & Secure Ordering
                  </p>

                  <p className="mt-1 text-[11px] leading-5 text-foreground-secondary">
                    Send your complete product list and PDF receipt
                    directly to Ali Cement House.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
