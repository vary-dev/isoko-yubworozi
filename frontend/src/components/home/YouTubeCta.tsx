"use client";
import { motion, useReducedMotion } from "framer-motion";
import { useI18n } from "@/lib/i18n";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function YouTubeCta() {
  const { t } = useI18n();
  const reduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-isoko-forest-deep py-10 text-white sm:py-12">
      {/* Single-hue accent glow — lime only */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(196,240,66,.16),transparent_40%)]"
      />

      <div className="section-shell relative">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          viewport={{ once: true, margin: "-40px" }}
          className="group glass-card flex flex-col gap-4 rounded-2xl border border-white/15 p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:p-5"
        >
          {/* Left: icon + copy */}
          <div className="flex min-w-0 items-center gap-3 sm:gap-4">
            {/* Interactive icon badge */}
            <motion.span
              aria-hidden="true"
              whileHover={reduced ? undefined : { scale: 1.08, rotate: -4 }}
              transition={{ type: "spring", stiffness: 380, damping: 18 }}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-isoko-lime/30 bg-isoko-lime/10 text-lg text-isoko-lime sm:h-11 sm:w-11"
            >
              <i className="fa-brands fa-youtube" />
            </motion.span>

            <div className="min-w-0">
              <h2 className="truncate text-base font-bold leading-tight text-white sm:text-lg">
                {t("cta.title")}
              </h2>
              <p className="mt-0.5 truncate text-xs leading-relaxed text-white/65 sm:text-sm">
                {t("cta.body")}
              </p>
            </div>
          </div>

          {/* Right: compact CTA — hover slides arrow, button lifts */}
          <motion.a
            href="https://youtube.com/@Isokoyubworozi"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={reduced ? undefined : { y: -1 }}
            whileTap={reduced ? undefined : { y: 0, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className={cn(
              buttonVariants({ variant: "primary", size: "default" }), // Changed to default
              "group/btn shrink-0 self-start sm:self-auto px-4 py-2 text-sm" // Added compact padding
            )}
          >
            {t("cta.visit")}
            <i
              aria-hidden="true"
              className="fa-solid fa-arrow-up-right-from-square ml-1.5 text-[9px] transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
            />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}