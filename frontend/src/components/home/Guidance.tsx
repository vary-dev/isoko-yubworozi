"use client";
import { motion, useReducedMotion, useMotionValue, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";
import { useI18n } from "@/lib/i18n";
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const features = [
  {
    title: "guidance.videoTitle" as const,
    description: "guidance.videoBody" as const,
    icon: "fa-solid fa-circle-play",
    link: "/videos",
    accent: "hover:shadow-[0_8px_30px_-8px_rgba(196,240,66,0.5)]",
  },
  {
    title: "guidance.articleTitle" as const,
    description: "guidance.articleBody" as const,
    icon: "fa-solid fa-newspaper",
    link: "/blog",
    accent: "hover:shadow-[0_8px_30px_-8px_rgba(26,107,60,0.45)]",
  },
  {
    title: "guidance.bookTitle" as const,
    description: "guidance.bookBody" as const,
    icon: "fa-solid fa-book-open",
    link: "/books",
    accent: "hover:shadow-[0_8px_30px_-8px_rgba(163,230,53,0.45)]",
  },
];

/* Interactive tilt card — tracks cursor, respects reduced motion */
function FeatureCard({
  item,
  index,
  reduced,
}: {
  item: (typeof features)[number];
  index: number;
  reduced: boolean | null;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { t } = useI18n();

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rotateX = useTransform(my, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(mx, [-0.5, 0.5], [-6, 6]);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduced || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4, ease: "easeOut" }}
      viewport={{ once: true, margin: "-40px" }}
      className="min-w-0"
      style={{ perspective: 800 }}
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={reduced ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="h-full"
      >
        <Link href={item.link} className="group block h-full">
          <Card
            className={cn(
              "relative h-full overflow-hidden border border-isoko-forest/8 bg-white/85 backdrop-blur-sm",
              "transition-[box-shadow,transform,border-color] duration-300 ease-out",
              "hover:-translate-y-1 hover:border-isoko-emerald/25",
              item.accent
            )}
          >
            {/* Subtle lime wash on hover — pure decoration */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-isoko-lime/0 via-isoko-lime/0 to-isoko-lime/0 opacity-0 transition-opacity duration-300 group-hover:from-isoko-lime/10 group-hover:to-isoko-emerald/5 group-hover:opacity-100"
            />

            <CardContent className="flex h-full flex-col p-4 sm:p-5">
              <span
                aria-hidden="true"
                className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-isoko-lime-soft/45 text-base text-isoko-emerald transition-all duration-300 group-hover:scale-110 group-hover:bg-isoko-lime/50 group-hover:text-isoko-forest"
              >
                <i className={item.icon}></i>
              </span>

              <CardTitle className="mb-1.5 text-base leading-snug sm:text-lg">
                {t(item.title)}
              </CardTitle>

              <CardDescription className="mb-4 text-sm leading-relaxed line-clamp-2">
                {t(item.description)}
              </CardDescription>

              <span className="mt-auto inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wide text-isoko-emerald transition-all duration-300 group-hover:gap-2.5 group-hover:text-isoko-forest">
                {t("common.explore")}
                <i
                  aria-hidden="true"
                  className="fa-solid fa-arrow-right text-[9px] transition-transform duration-300 group-hover:translate-x-0.5"
                ></i>
              </span>
            </CardContent>
          </Card>
        </Link>
      </motion.div>
    </motion.div>
  );
}

export default function Guidance() {
  const { t } = useI18n();
  const reduced = useReducedMotion();

  return (
    <section
      className="relative overflow-hidden bg-isoko-canvas py-12 sm:py-16"
      aria-labelledby="guidance-title"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(34rem_18rem_at_8%_0%,rgba(163,230,53,.08),transparent_60%),radial-gradient(30rem_16rem_at_100%_100%,rgba(22,101,52,.06),transparent_62%)]"
      />

      <div className="section-shell relative">
        <div className="mb-8 max-w-xl">
          <p className="eyebrow mb-2 text-isoko-emerald">{t("guidance.eyebrow")}</p>
          <h2
            id="guidance-title"
            className="text-2xl font-bold text-isoko-forest text-balance sm:text-3xl"
          >
            {t("guidance.title")}
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          {features.map((item, idx) => (
            <FeatureCard key={item.link} item={item} index={idx} reduced={reduced} />
          ))}
        </div>
      </div>
    </section>
  );
}