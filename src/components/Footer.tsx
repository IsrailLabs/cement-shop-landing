
import { ArrowUpRight, MapPin, Phone, MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "91XXXXXXXXXX";
const PHONE_NUMBER = "+91 XXXXXXXXXX";

const links = [
  { name: "Home", href: "#home" },
  { name: "Products", href: "#products" },
  { name: "Categories", href: "#categories" },
  { name: "About Us", href: "#about" },
  { name: "Contact", href: "#contact" },
];

const productLinks = [
  "Cement",
  "Steel",
  "Bricks",
  "Sand",
  "Tiles",
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-background">

      {/* Top section */}
      <div className="container-main py-12 sm:py-16">

        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#home" className="inline-flex items-center gap-3">
              <img
                src="/image/logo_2.png"
                alt="Ali Cement House"
                className="h-11 w-auto object-contain"
              />
              <div>
                <h2 className="text-lg font-extrabold tracking-tight text-foreground">
                  ALI CEMENT HOUSE
                </h2>
                <p className="text-[10px] font-semibold uppercase tracking-[2px] text-brand">
                  Building Your Dreams
                </p>
              </div>
            </a>

            <p className="mt-5 max-w-sm text-sm leading-7 text-foreground-secondary">
              Quality construction materials for every foundation,
              every wall and every dream. Building stronger homes
              with trust and quality.
            </p>

          
          </div>

          {/* Explore */}
          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-widest text-foreground">
              Explore
            </h3>

            <div className="flex flex-col gap-4">
              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="w-fit text-sm text-foreground-secondary transition hover:translate-x-1 hover:text-brand"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-widest text-foreground">
              Categories
            </h3>

            <div className="flex flex-col gap-4">
              {productLinks.map((product) => (
                <a
                  key={product}
                  href="#products"
                  className="w-fit text-sm text-foreground-secondary transition hover:translate-x-1 hover:text-brand"
                >
                  {product}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-sm font-bold uppercase tracking-widest text-foreground">
              Contact Us
            </h3>

            <div className="space-y-5">

              <div className="flex gap-3">
                <MapPin size={19} className="mt-0.5 shrink-0 text-brand" />
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    Visit Our Store
                  </p>
                  <p className="mt-1 text-sm leading-6 text-foreground-secondary">
                    Add your shop address here
                  </p>
                </div>
              </div>

              <a
                href={`tel:${PHONE_NUMBER.replace(/\s/g, "")}`}
                className="flex items-center gap-3 text-sm text-foreground-secondary transition hover:text-brand"
              >
                <Phone size={18} className="text-brand" />
                {PHONE_NUMBER}
              </a>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-sm text-foreground-secondary transition hover:text-brand"
              >
                <MessageCircle size={18} className="text-brand" />
                WhatsApp Enquiry
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border">
        <div className="container-main flex flex-col items-center justify-between gap-3 py-5 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-foreground-secondary">
            © {new Date().getFullYear()} Ali Cement House. All rights reserved.
          </p>

          <p className="text-xs text-foreground-secondary">
            Made with care for stronger foundations.
          </p>

          <a
            href="#home"
            className="text-xs font-bold text-brand transition hover:opacity-70"
          >
            Back to top ↑
          </a>
        </div>
      </div>

    </footer>
  );
}
