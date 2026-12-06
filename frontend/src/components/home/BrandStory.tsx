"use client";
import { motion, useReducedMotion } from "framer-motion";
import { useI18n } from "@/lib/i18n";

export default function BrandStory() {
  const { t } = useI18n();
  const reduced = useReducedMotion();
  
  const pillars = [
    ["fa-shield-virus", "story.health"],
    ["fa-wheat-awn", "story.feed"],
    ["fa-chart-line", "story.business"]
  ] as const;

  return (
    <section className="relative overflow-hidden bg-isoko-canvas py-12 sm:py-16">
      <div className="section-shell">
        
        {/* Top Row: Heading (Left) and Body Text (Right) */}
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end lg:gap-12 mb-12">
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <p className="eyebrow mb-2 text-isoko-emerald">{t("story.eyebrow")}</p>
            {/* Heavy, condensed heading to match the reference */}
            <h2 className="font-condensed text-3xl font-extrabold uppercase leading-[1.1] tracking-tight text-isoko-forest sm:text-4xl">
              {t("story.title")}
            </h2>
          </motion.div>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <p className="text-sm leading-relaxed text-isoko-muted sm:text-base max-w-lg">
              {t("story.body")}
            </p>
          </motion.div>
        </div>

        {/* Bottom Row: Pillars with smaller, interactive cards */}
        <div className="grid gap-3 sm:grid-cols-3">
          {pillars.map(([icon, key], index) => (
            <motion.div
              key={key}
              initial={reduced ? false : { opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.35 }}
              className="group rounded-xl bg-white p-4 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-lift border border-transparent hover:border-isoko-emerald/10"
            >
              <span 
                aria-hidden="true" 
                className="grid h-9 w-9 place-items-center rounded-lg bg-isoko-lime-soft/45 text-sm text-isoko-emerald transition-transform duration-300 group-hover:scale-110"
              >
                <i className={`fa-solid ${icon}`} />
              </span>
              <h3 className="mt-3 text-sm font-bold text-isoko-forest leading-tight">
                {t(key)}
              </h3>
            </motion.div>
          ))}
        </div>
        
      </div>
    </section>
  );
}