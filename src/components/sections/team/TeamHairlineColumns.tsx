import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useImageReady, useKitMotion } from "@/components/kit/kitMotion";
import { modelChapter, type ModelChapter } from "@/components/kit/modelPose";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Member = { name: string; role: string; imageSrc?: string; imageAlt?: string };

type TeamHairlineColumnsProps = {
  counter?: string;
  title?: string;
  script?: string;
  ghost?: string;
  portraits?: boolean;
  description?: string;
  items?: Member[];
  model?: ModelChapter;
  media?: "model" | "image";
  ariaLabel?: string;
  className?: string;
};

const EASE = [0.19, 1, 0.22, 1] as const;

const px = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=400`;

function LetterTitle({ title }: { title: string }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "0px 0px 0px 0px" });
  const show = reduce || inView;
  const words = title.split(/\s+/).filter(Boolean);
  const total = Math.max(1, title.replace(/\s/g, "").length);
  let index = 0;

  return (
    <h2 ref={ref} className="mt-[clamp(0.875rem,1.1vw,1.25rem)] flex flex-wrap justify-center gap-x-[0.35em] text-center text-[length:min(var(--text-h1),11vw)] leading-[1] [text-transform:var(--display-case,uppercase)] tracking-[0.05em]">
      <div className="sr-only">{title}</div>
      {words.map((word, wi) => (
        <div key={wi} aria-hidden="true" className="flex max-w-full flex-wrap justify-center">
          {Array.from(word).map((char) => {
            const i = index++;
            const mix = Math.round(78 - (i / Math.max(1, total - 1)) * 62);
            return (
              <motion.div
                key={i}
                className="inline-block"
                style={{ color: `color-mix(in srgb, var(--foreground) ${mix}%, var(--tint-3))` }}
                initial={reduce ? false : { y: "-50%", opacity: 0 }}
                animate={show ? { y: "0%", opacity: 1 } : { y: "-50%", opacity: 0 }}
                transition={{ duration: 1, ease: EASE, delay: i * 0.04 }}
              >
                {char}
              </motion.div>
            );
          })}
        </div>
      ))}
    </h2>
  );
}

function PortraitItem({ item, index }: { item: Member; index: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const ready = useImageReady(ref, inView);

  return (
    <motion.li
      ref={ref}
      initial={reduce ? false : { opacity: 0, y: 16 }}
      animate={inView && ready ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: kit.slow, ease: EASE, delay: 0.1 + (index % 4) * 0.08 }}
      className="flex min-w-0 flex-col items-center text-center"
    >
      {item.imageSrc && (
        <div className="relative aspect-[3/4.4] w-full max-w-[15rem] overflow-hidden rounded-full">
          <Media src={item.imageSrc} alt={item.imageAlt ?? item.name} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
        </div>
      )}
      <h3 className="mt-[clamp(1rem,1.8vw,1.5rem)] text-balance text-[length:var(--text-h3)] leading-[1.1] [font-family:var(--font-heading)] [overflow-wrap:anywhere]">{item.name}</h3>
      <p className="mt-[0.375rem] text-[length:calc(var(--text-script)*0.7)] leading-[0.9] text-accent [font-family:var(--font-accent)]">{item.role}</p>
    </motion.li>
  );
}

const TeamHairlineColumns = ({
  counter,
  title = "The People",
  script,
  ghost,
  portraits,
  description = "A small studio of makers, engineers and designers who see every piece through from first sketch to final finish.",
  items = [
    { name: "Elena Marsh", role: "Founder", imageSrc: px(8790862), imageAlt: "Portrait of Elena Marsh" },
    { name: "Daniel Okafor", role: "Engineering", imageSrc: px(12311564), imageAlt: "Portrait of Daniel Okafor" },
    { name: "Sanne Bakker", role: "Design", imageSrc: px(14055666), imageAlt: "Portrait of Sanne Bakker" },
    { name: "Tomas Berg", role: "Client Relations", imageSrc: px(8801041), imageAlt: "Portrait of Tomas Berg" },
  ],
  model,
  media = "model",
  ariaLabel,
  className,
}: TeamHairlineColumnsProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const people = items;
  const cut = Math.ceil(people.length / 2);
  const sides = [people.slice(0, cut), people.slice(cut)];
  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0 },
    whileInView: { opacity: 1 },
    viewport: { once: true, margin: "0px 0px 0px 0px" },
    transition: { duration: kit.slow, ease: EASE, delay },
  });
  const draw = (axis: "x" | "y", delay: number) => ({
    initial: reduce ? false : axis === "x" ? { scaleX: 0 } : { scaleY: 0 },
    whileInView: axis === "x" ? { scaleX: 1 } : { scaleY: 1 },
    viewport: { once: true, margin: "0px 0px -10% 0px" },
    transition: { duration: 1.6, ease: EASE, delay },
  });

  return (
    <section aria-label={ariaLabel ?? title} {...modelChapter(media === "model" ? model : undefined)} className={cn("relative overflow-x-clip py-[var(--section-space)] text-foreground", className)}>
      {ghost && (
        <p aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[calc(var(--section-space)+clamp(3rem,6vw,5rem))] -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[length:calc(var(--text-display)*1.7)] leading-none text-accent/15 [font-family:var(--font-accent)]">
          {ghost}
        </p>
      )}
      <div className="relative mx-auto flex w-[var(--container)] flex-col items-center">
        <motion.div {...fade(0)} className="flex items-center justify-center">
          <svg aria-hidden="true" width="9" height="9" viewBox="0 0 8 8" fill="none" className="text-foreground">
            <path fill="currentColor" d="M3.5 0h1v8h-1z" />
            <path fill="currentColor" d="M8 3.5v1H0v-1z" />
          </svg>
        </motion.div>
        <motion.p {...fade(0.1)} aria-hidden={counter ? undefined : true} className="mt-[clamp(0.5rem,0.8vw,0.75rem)] text-[length:var(--text-label)] leading-none tabular-nums text-foreground/40">
          {counter ?? `${String(people.length).padStart(2, "0")} / ${String(people.length).padStart(2, "0")}`}
        </motion.p>
        {script && (
          <motion.p {...fade(0.1)} className="mt-[clamp(0.75rem,1vw,1rem)] text-[length:var(--text-script)] leading-[0.9] text-accent [font-family:var(--font-accent)]">
            {script}
          </motion.p>
        )}
        <LetterTitle title={title} />
        {description && (
          <motion.p {...fade(0.3)} className="mt-[clamp(1rem,1.4vw,1.25rem)] max-w-[22rem] text-balance text-center text-[length:var(--text-small)] leading-[1.4] text-foreground/50">
            {description}
          </motion.p>
        )}
      </div>

      {portraits && media === "image" ? (
        <ul className="relative mx-auto mt-[clamp(1.5rem,3vw,3rem)] grid w-[var(--container)] max-w-[68rem] grid-cols-2 gap-x-[var(--gap)] gap-y-[clamp(2.5rem,5vw,4rem)] lg:grid-cols-4">
          {people.map((item, index) => (
            <PortraitItem key={index} item={item} index={index} />
          ))}
        </ul>
      ) : (
      <div className="relative mt-[clamp(1.5rem,3vw,3rem)]">
        <motion.div aria-hidden="true" {...draw("x", 0.1)} className="pointer-events-none absolute inset-x-0 top-1/2 hidden h-px bg-foreground/10 lg:block" />
        <motion.div aria-hidden="true" {...draw("y", 0.2)} className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-px origin-top bg-foreground/10 lg:block" />
        {media === "model" && (
          <motion.div aria-hidden="true" {...fade(0.3)} className="pointer-events-none absolute inset-0 hidden overflow-hidden lg:block">
            <div className="absolute left-1/2 top-1/2 h-px w-[200vmax] -translate-x-1/2 rotate-[32deg] bg-foreground/[0.06]" />
            <div className="absolute left-1/2 top-1/2 h-px w-[200vmax] -translate-x-1/2 -rotate-[32deg] bg-foreground/[0.06]" />
          </motion.div>
        )}

        <div className={cn("relative mx-auto grid w-[var(--container)] grid-cols-2 gap-x-[clamp(1rem,4vw,2rem)] gap-y-[clamp(1.75rem,6vw,2.5rem)]", media === "model" ? "lg:min-h-[clamp(22rem,40vw,40rem)] lg:grid-cols-[minmax(0,1fr)_clamp(16rem,30vw,30rem)_minmax(0,1fr)] lg:gap-0" : "lg:min-h-[clamp(16rem,24vw,24rem)] lg:grid-cols-[minmax(0,1fr)_clamp(5rem,10vw,10rem)_minmax(0,1fr)] lg:gap-0")}>
          {media === "model" && (
            <div data-model-anchor className="relative col-span-2 mx-auto aspect-[4/5] h-[clamp(18rem,80vw,26rem)] lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:h-[clamp(18rem,34vw,34rem)] lg:self-center" />
          )}
          {sides.map((side, s) => (
            <ul
              key={s}
              className={cn(
                "contents lg:row-start-1 lg:flex lg:flex-col lg:justify-center lg:gap-[clamp(2.5rem,5vw,5rem)]",
                s === 0 ? "lg:col-start-1 lg:items-end" : "lg:col-start-3 lg:items-start",
              )}
            >
              {side.map((item, i) => {
                const index = s * cut + i;
                return (
                  <motion.li
                    key={index}
                    initial={reduce ? false : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "0px 0px 0px 0px" }}
                    transition={{ duration: kit.slow, ease: EASE, delay: 0.1 + index * 0.06 }}
                    className={cn(
                      "flex min-w-0 flex-col items-start gap-[0.875rem] border-t border-foreground/15 pt-[1rem] lg:items-center lg:gap-[clamp(0.875rem,1.2vw,1.25rem)] lg:border-t-0 lg:pt-0",
                      s === 0 ? "lg:flex-row-reverse lg:text-right" : "lg:flex-row",
                    )}
                  >
                    <div aria-hidden="true" className="hidden h-px w-[clamp(2rem,5vw,5rem)] shrink-0 bg-foreground/25 lg:block" />
                    {item.imageSrc && (
                      <div className="relative size-[clamp(3rem,4vw,3.75rem)] shrink-0 overflow-hidden">
                        <Media src={item.imageSrc} alt={item.imageAlt ?? item.name} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover grayscale" />
                      </div>
                    )}
                    <div className="min-w-0 lg:max-w-[12rem]">
                      <div className="text-[length:var(--text-label)] leading-none tabular-nums text-foreground/40">
                        <div aria-hidden="true" className="inline">{String(index + 1).padStart(2, "0")} / </div>
                        <p className="inline">{item.role}</p>
                      </div>
                      <p className="mt-[0.5rem] text-[length:max(0.75rem,0.8333vw)] leading-[1.2] [overflow-wrap:anywhere]">{item.name}</p>
                    </div>
                  </motion.li>
                );
              })}
            </ul>
          ))}
        </div>
      </div>
      )}
    </section>
  );
};

export default TeamHairlineColumns;
