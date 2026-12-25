
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUp,
  ArrowUpRight,
  MapPin,
  Phone,
  MessageCircle,
  ShieldCheck,
  Hand,
  Building2,
} from "lucide-react";

type Owner = {
  id: number;
  name: string;
  role: string;
  image: string;
  contact: string;
};

const initialOwners: Owner[] = [
  {
    id: 1,
    name: "Ali Asgar Ansari",
    role: "Founder & Business Owner",
    image: "/image/ali_asgar_pic.jpg",
    contact : "+91 9939509705"
  },
  {
    id: 2,
    name: "Saklen Ansari",
    role: "Founder & Business Owner",
    image: "/image/saklen_img.jpg",
    contact: "+91 7700849894"
  },
];

const CONTACT_NUMBER = "+91 9939509705";
const WHATSAPP_NUMBER = "+917700849894";

export default function About() {
  const [owners, setOwners] = useState(initialOwners);
  const [swipeCount, setSwipeCount] = useState(0);

  const moveOwnerToBack = (ownerId: number) => {
    setOwners((current) => {
      if (current.length <= 1) return current;

      const index = current.findIndex((owner) => owner.id === ownerId);
      if (index === -1) return current;

      const updated = [...current];
      const [selected] = updated.splice(index, 1);
      updated.push(selected);

      return updated;
    });

    setSwipeCount((count) => count + 1);
  };

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-background py-20 sm:py-28"
    >
      <div className="container-main mx-auto px-4 sm:px-6">

        {/* Main two column layout */}
        <div className="grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">

          {/* LEFT: 3D OWNER STACK */}
          <div className="relative mx-auto w-full max-w-[390px]">

            <div className="mb-7">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-brand">
                <span className="h-px w-7 bg-brand" />
                Meet Our Owners
              </span>

              <h2 className="mt-3 text-2xl font-black text-foreground sm:text-3xl">
                Business Card Of The
                <span className="text-brand"> Owner.</span>
              </h2>
            </div>

            {/* Stack stage */}
            <div className="relative mx-auto h-[455px] w-full max-w-[330px] select-none [perspective:1200px] sm:h-[490px]">

              {/* Decorative background */}
              <div className="absolute left-1/2 top-1/2 h-[75%] w-[75%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand/10 blur-[75px]" />

              <AnimatePresence initial={false}>
                {owners.map((owner, index) => {
                  const isFront = index === 0;
                  const depth = index;

                  return (
                    <motion.div
                      key={owner.id}
                      initial={{
                        opacity: 0,
                        y: 60,
                        scale: 0.85,
                        rotateZ: 8,
                      }}
                      animate={{
                        opacity: 1 - depth * 0.12,
                        y: depth * 13,
                        x: depth * 11,
                        scale: 1 - depth * 0.045,
                        rotateZ: depth * 3,
                      }}
                      exit={{
                        opacity: 0,
                        y: -180,
                        x: 35,
                        rotateZ: -12,
                        scale: 0.88,
                        transition: { duration: 0.3 },
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 280,
                        damping: 27,
                      }}
                      drag={isFront ? "y" : false}
                      dragConstraints={{ top: -150, bottom: 25 }}
                      dragElastic={0.75}
                      dragMomentum={false}
                      onDragEnd={(_, info) => {
                        if (
                          info.offset.y < -85 ||
                          info.velocity.y < -500
                        ) {
                          moveOwnerToBack(owner.id);
                        }
                      }}
                      whileDrag={
                        isFront
                          ? {
                              rotateZ: -5,
                              scale: 0.96,
                              cursor: "grabbing",
                            }
                          : undefined
                      }
                      style={{
                        zIndex: owners.length - index,
                        transformStyle: "preserve-3d",
                        touchAction: isFront ? "none" : "auto",
                        cursor: isFront ? "grab" : "default",
                      }}
                      className="absolute inset-x-0 top-0 mx-auto w-[min(76%,253px)]"
                    >
                      {/* 9:16 portrait card */}
                      <div className="relative aspect-[9/16] overflow-hidden rounded-[24px] border border-border bg-surface shadow-2xl">

                        <img
                          src={owner.image}
                          alt={owner.name}
                          draggable={false}
                          loading={index === 0 ? "eager" : "lazy"}
                          className="pointer-events-none h-full w-full select-none object-cover"
                        />

                        {/* Image overlay */}
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/15 to-transparent" />

                        {/* Top label */}
                        <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
                          <span className="rounded-full border border-white/25 bg-black/30 px-3 py-1.5 text-[9px] font-bold uppercase tracking-widest text-white backdrop-blur-md">
                            ALI CEMENT HOUSE
                          </span>

                          <span className="flex size-8 items-center justify-center rounded-full bg-brand text-white">
                            <Building2 size={15} />
                          </span>
                        </div>

                        {/* Owner details */}
                        <div className="absolute inset-x-0 bottom-0 p-5">
                          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/65">
                            Business Owner
                          </span>

                          <h3 className="mt-2 text-xl font-black text-white sm:text-2xl">
                            {owner.name}
                          </h3>

                          <p className="mt-1 text-xs text-white/75">
                            {owner.role}
                          </p>

                          <div className="mt-5 flex items-center gap-2 border-t border-white/20 pt-4 text-[10px] font-semibold uppercase tracking-wider text-white/80">
                            <Phone size={13} />
                            {owner.contact}
                          </div>
                        </div>

                        {/* Swipe indicator */}
                        {isFront && (
                          <div className="pointer-events-none absolute right-4 top-1/2 flex -translate-y-1/2 flex-col items-center gap-1 rounded-full border border-white/30 bg-black/30 px-2 py-3 text-white backdrop-blur-md">
                            <ArrowUp size={15} />
                            <span className="text-[8px] font-bold uppercase tracking-wider [writing-mode:vertical-rl]">
                              Swipe
                            </span>
                          </div>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* Gesture instructions */}
            <div className="mt-3 flex flex-col items-center justify-center gap-3 text-center">
              <div className="flex items-center gap-2 text-xs font-semibold text-foreground-secondary">
                <Hand size={16} className="text-brand" />
                Swipe the front card upward to meet the next owner
              </div>

              <div className="flex items-center gap-2">
                {owners.map((owner, index) => (
                  <span
                    key={owner.id}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      index === 0
                        ? "w-7 bg-brand"
                        : "w-2 bg-foreground-secondary/30"
                    }`}
                  />
                ))}
              </div>

              <span className="text-[10px] text-foreground-secondary">
                {swipeCount > 0
                  ? `${swipeCount} owner card${swipeCount > 1 ? "s" : ""} moved`
                  : `${owners.length} owners · Interactive 3D stack`}
              </span>
            </div>
          </div>

          {/* RIGHT: ABOUT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/5 px-4 py-2 text-xs font-bold uppercase tracking-wider text-brand">
              <ShieldCheck size={15} />
              About Ali Cement House
            </span>

            <h2 className="mt-6 text-3xl font-black leading-[1.15] tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Building Strong
              <span className="block text-brand">
                Foundations.
              </span>
              Creating Lasting Trust.
            </h2>

            <p className="mt-6 text-sm leading-8 text-foreground-secondary sm:text-base">
              ALI CEMENT HOUSE is a construction materials business
              based in Patna, Bihar. We aim to make it easier for
              homeowners, contractors and builders to find and
              enquire about essential construction materials.
            </p>

            <p className="mt-4 text-sm leading-8 text-foreground-secondary">
              From cement and steel to other building essentials,
              our focus is on providing convenient product choices,
              helpful guidance and customer-focused service.
            </p>

            {/* Business values */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                "Quality-focused products",
                "Recognised brands",
                "Helpful customer support",
                "Convenient material enquiries",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand">
                    <ShieldCheck size={17} />
                  </span>

                  <span className="text-sm font-semibold text-foreground">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Address */}
            <div className="mt-9 flex items-center gap-4 border-t border-border pt-7">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
                <MapPin size={22} />
              </div>

              <div>
                <p className="text-xs font-semibold text-foreground-secondary">
                  Visit Our Store
                </p>
                <p className="mt-1 text-sm font-bold text-foreground">
                  Chirudih, Balgo More, Giridih
                </p>
                <p className="mt-1 text-xs text-foreground-secondary">
                  Your local construction material partner
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* BOTTOM CONTACT STRIP */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative mt-20 overflow-hidden rounded-2xl bg-brand p-6 text-white sm:p-9"
        >
          <div className="pointer-events-none absolute -right-16 -top-24 size-64 rounded-full border-[35px] border-white/10" />

          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/70">
                Let's Connect
              </p>

              <h3 className="mt-3 text-2xl font-black sm:text-3xl">
                Have a Construction Project?
              </h3>

              <p className="mt-2 text-sm text-white/75">
                Talk to us about your material requirements.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href={`tel:${CONTACT_NUMBER.replace(/\s/g, "")}`}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/20"
              >
                <Phone size={17} />
                Call Us
              </a>

              <a
                href={`https://wa.me/${WHATSAPP_NUMBER}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/40 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/20"
              >
                <MessageCircle size={17} />
                WhatsApp
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
