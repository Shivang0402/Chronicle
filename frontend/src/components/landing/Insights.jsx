import { motion, useReducedMotion } from "framer-motion";
import AnimatedText from "../ui/AnimatedText";
import Reveal, { RevealGroup, RevealItem } from "../ui/Reveal";

const reflections = [
  {
    title: "Writing rhythm",
    body: "See how often you write, how many words you add, and how long your streaks last.",
    caption: "Time ranges",
    value: "Week · Month · Year · All time",
    visual: "graph",
  },
  {
    title: "Mood distribution",
    body: "See which moods appear most often across your entries.",
    caption: "Mood mix",
    value: "Most common · Peaceful",
    visual: "mood",
  },
  {
    title: "Tag frequency",
    body: "See which topics keep turning up in your writing.",
    caption: "Top tags",
    value: "#morning · #walks · #reflections",
    visual: "tags",
  },
];

const bars = [
  { height: 42, color: "rgb(var(--color-sage-light))" },
  { height: 68, color: "rgb(var(--color-sage))" },
  { height: 50, color: "rgb(var(--color-chart-sand))" },
  { height: 82, color: "rgb(var(--color-chart-sage-soft))" },
  { height: 58, color: "rgb(var(--color-chart-stone-light))" },
  { height: 92, color: "rgb(var(--color-sage-deep))" },
  { height: 72, color: "rgb(var(--color-chart-stone))" },
];

const moodTiles = [
  {
    name: "Peaceful",
    size: "col-span-2",
    background: "rgb(var(--color-sage-subtle))",
    color: "rgb(var(--color-sage-deep))",
  },
  {
    name: "Grateful",
    size: "col-span-1",
    background: "rgb(var(--color-chart-sand) / 0.42)",
    color: "rgb(var(--color-charcoal))",
  },
  {
    name: "Reflective",
    size: "col-span-1",
    background: "rgb(var(--color-chart-stone) / 0.16)",
    color: "rgb(var(--color-charcoal-muted))",
  },
  {
    name: "Inspired",
    size: "col-span-2",
    background: "rgb(var(--color-sage-light) / 0.8)",
    color: "rgb(var(--color-sage-deep))",
  },
];

const tags = [
  {
    label: "#morning",
    width: 82,
    color: "rgb(var(--color-sage-deep))",
  },
  {
    label: "#walks",
    width: 64,
    color: "rgb(var(--color-chart-sand))",
  },
  {
    label: "#reflections",
    width: 48,
    color: "rgb(var(--color-chart-stone))",
  },
];

export default function Insights() {
  const reduce = useReducedMotion();

  return (
    <section id="insights" className="scroll-mt-24 py-12 sm:py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <Reveal variant="left" y={20} blur={false}>
              <span className="eyebrow mb-3 block">Looking back</span>
            </Reveal>
            <AnimatedText
              as="h2"
              mode="blur"
              once={false}
              delay={0.1}
              className="font-serif text-3xl tracking-tight text-charcoal sm:text-5xl"
              parts={[{ text: "Notice what returns." }]}
            />
          </div>
          <Reveal
            variant="right"
            className="md:col-span-4 md:justify-self-end"
            delay={0.18}
            x={20}
            blur={false}
          >
            <p className="max-w-sm text-sm leading-relaxed text-charcoal-muted md:text-right">
              Your journal can show more than words on a page. It can show how
              often you write, which moods keep appearing, and which themes you
              return to.
            </p>
          </Reveal>
        </div>

        <RevealGroup
          className="mt-12 grid gap-12 md:grid-cols-3 md:gap-14"
          delay={0.16}
          stagger={0.12}
        >
          {reflections.map((reflection) => (
            <RevealItem
              key={reflection.title}
              variant="scale"
              y={14}
              className="h-full"
            >
              <div className="flex h-full flex-col">
                <h3 className="font-serif text-xl text-charcoal md:text-2xl">
                  {reflection.title}
                </h3>
                <p className="mt-2 max-w-xs text-sm font-light leading-relaxed text-charcoal-muted">
                  {reflection.body}
                </p>

                <div className="mt-8 min-h-28 flex-1 sm:min-h-32">
                  {reflection.visual === "graph" && (
                    <div
                      role="img"
                      aria-label="Writing activity shown as a taller bar graph"
                      className="flex h-full w-full items-end gap-2"
                    >
                      {bars.map((bar, barIndex) => (
                        <motion.span
                          key={barIndex}
                          aria-hidden="true"
                          style={{
                            height: `${bar.height}%`,
                            backgroundColor: bar.color,
                          }}
                          initial={{ scaleY: reduce ? 1 : 0 }}
                          whileInView={{ scaleY: 1 }}
                          viewport={{ once: false, amount: 0.5 }}
                          transition={{
                            duration: reduce ? 0 : 0.7,
                            delay: reduce ? 0 : barIndex * 0.05,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className="w-full origin-bottom rounded-t-sm"
                        />
                      ))}
                    </div>
                  )}

                  {reflection.visual === "mood" && (
                    <div
                      className="grid h-full w-full grid-cols-3 grid-rows-2 gap-2"
                      role="img"
                      aria-label="Mood mix showing Peaceful, Grateful, Reflective and Inspired"
                    >
                      {moodTiles.map((tile, tileIndex) => (
                        <motion.div
                          key={tile.name}
                          aria-hidden="true"
                          style={{
                            backgroundColor: tile.background,
                            color: tile.color,
                          }}
                          initial={{
                            opacity: reduce ? 1 : 0,
                            y: reduce ? 0 : 10,
                          }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: false, amount: 0.5 }}
                          transition={{
                            duration: reduce ? 0 : 0.6,
                            delay: reduce ? 0 : tileIndex * 0.07,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          className={`flex items-end rounded-xl p-3 font-serif text-sm sm:text-base ${tile.size}`}
                        >
                          {tile.name}
                        </motion.div>
                      ))}
                    </div>
                  )}

                  {reflection.visual === "tags" && (
                    <div className="flex h-full w-full flex-col justify-center gap-3">
                      {tags.map((tag, tagIndex) => (
                        <div key={tag.label} className="flex items-center gap-3">
                          <span className="w-20 shrink-0 text-[10px] text-charcoal-muted">
                            {tag.label}
                          </span>
                          <div className="h-2 flex-1 overflow-hidden rounded-full bg-warm-beige/70">
                            <motion.span
                              style={{
                                width: `${tag.width}%`,
                                backgroundColor: tag.color,
                              }}
                              initial={{ scaleX: reduce ? 1 : 0 }}
                              whileInView={{ scaleX: 1 }}
                              viewport={{ once: false, amount: 0.5 }}
                              transition={{
                                duration: reduce ? 0 : 0.8,
                                delay: reduce ? 0 : tagIndex * 0.08,
                                ease: [0.16, 1, 0.3, 1],
                              }}
                              className="block h-full origin-left rounded-full"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-auto flex flex-col gap-1 pt-8">
                  <span className="text-[9px] uppercase tracking-wider text-muted-gray">
                    {reflection.caption}
                  </span>
                  <span className="font-serif text-sm text-charcoal sm:text-base">
                    {reflection.value}
                  </span>
                </div>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
