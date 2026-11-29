import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, KeyRound, LockKeyhole, PenLine, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import AnimatedText from "../ui/AnimatedText";
import Reveal, { RevealGroup, RevealItem } from "../ui/Reveal";

const easing = [0.16, 1, 0.3, 1];

const promises = [
  {
    icon: PenLine,
    title: "Private from the start",
    body: "Your writing is protected on your device before it is saved.",
  },
  {
    icon: KeyRound,
    title: "Only you can unlock it",
    body: "Your entries open with your passphrase, not with ours.",
  },
  {
    icon: ShieldCheck,
    title: "Safe in your archive",
    body: "Your words and everything you add to them stay protected.",
  },
];

const journey = [
  {
    icon: PenLine,
    label: "You write",
    body: "A page holds the day in your own words.",
  },
  {
    icon: LockKeyhole,
    label: "It is protected",
    body: "The whole entry is sealed before it leaves.",
  },
  {
    icon: KeyRound,
    label: "You read it",
    body: "Only you can open it again.",
  },
];

const pageLines = [92, 76, 84, 58];

function ClosingLock() {
  const reduce = useReducedMotion();

  return (
    <motion.svg
      viewBox="0 0 96 96"
      fill="none"
      aria-hidden="true"
      className="h-24 w-24 shrink-0 text-sage-deep sm:h-28 sm:w-28"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.45 }}
    >
      <motion.circle
        cx="48"
        cy="61"
        r="14"
        stroke="currentColor"
        strokeWidth="1"
        style={{ transformOrigin: "48px 61px" }}
        variants={{
          hidden: { opacity: 0, scale: reduce ? 1 : 0.6 },
          visible: {
            opacity: reduce ? 1 : 0.35,
            scale: 1,
            transition: {
              duration: reduce ? 0 : 0.5,
              delay: reduce ? 0 : 0.65,
              ease: easing,
            },
          },
        }}
      />
      <motion.path
        d="M29 47V35a19 19 0 0 1 38 0v12"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        style={{ transformOrigin: "67px 47px" }}
        variants={{
          hidden: {
            y: reduce ? 0 : -12,
            rotate: reduce ? 0 : -16,
            opacity: reduce ? 1 : 0.55,
          },
          visible: {
            y: reduce ? 0 : [-12, 3, 0],
            rotate: reduce ? 0 : [-16, 2, 0],
            opacity: 1,
            transition: reduce
              ? { duration: 0 }
              : {
                  duration: 0.9,
                  delay: 0.18,
                  times: [0, 0.65, 1],
                  ease: easing,
                },
          },
        }}
      />
      <motion.g
        style={{ transformOrigin: "48px 64px" }}
        variants={{
          hidden: {
            y: reduce ? 0 : 8,
            scale: reduce ? 1 : 0.94,
            opacity: reduce ? 1 : 0,
          },
          visible: {
            y: 0,
            scale: reduce ? 1 : [0.94, 1.03, 1],
            opacity: 1,
            transition: reduce
              ? { duration: 0 }
              : {
                  duration: 0.6,
                  delay: 0.05,
                  times: [0, 0.65, 1],
                  ease: easing,
                },
          },
        }}
      >
        <rect
          x="23"
          y="45"
          width="50"
          height="39"
          rx="10"
          stroke="currentColor"
          strokeWidth="3.5"
        />
        <circle cx="48" cy="61" r="3" fill="currentColor" />
        <path
          d="M48 65v9"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </motion.g>
    </motion.svg>
  );
}

export default function EncryptionFeature() {
  const reduce = useReducedMotion();

  return (
    <section
      id="privacy"
      className="relative scroll-mt-24 overflow-hidden bg-warm-beige/40 py-16 sm:py-20 md:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 paper-texture opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-0 h-80 w-80 rounded-full bg-sage-light/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-sage-subtle/45 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-stretch lg:gap-16">
          <Reveal
            variant="left"
            x={20}
            blur={false}
            once
            className="lg:col-span-7"
          >
            <div className="flex h-full flex-col justify-center gap-10 py-2 sm:gap-12">
              <div className="flex items-start gap-5">
                <ClosingLock />
                <div className="pt-1 sm:pt-2">
                  <span className="text-[11px] uppercase tracking-[0.16em] text-sage-deep">
                    Your private space
                  </span>
                  <p className="mt-2 max-w-md font-serif text-2xl leading-snug text-charcoal sm:text-3xl">
                    Your entries are end-to-end encrypted.
                  </p>
                </div>
              </div>

              <div>
                <p className="max-w-xl text-sm leading-relaxed text-charcoal-muted sm:text-base">
                  Everything you add to an entry — images, moods, tags, and more
                  — is protected too. Only you can open it.
                </p>
                <div className="mt-6 flex items-end gap-4">
                  <div aria-hidden="true" className="flex-1 space-y-3">
                    {pageLines.map((width, index) => (
                      <motion.span
                        key={index}
                        style={{ width: `${width}%` }}
                        initial={{
                          scaleX: reduce ? 1 : 0,
                          y: reduce ? 0 : 6,
                          opacity: reduce ? 1 : 0,
                        }}
                        whileInView={{ scaleX: 1, y: 0, opacity: 1 }}
                        viewport={{ once: false, amount: 0.5 }}
                        transition={{
                          duration: reduce ? 0 : 0.85,
                          delay: reduce ? 0 : 0.12 + index * 0.12,
                          ease: easing,
                        }}
                        className={`block h-px origin-left ${
                          index === 1 ? "bg-sage/60" : "bg-charcoal/10"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.16em] text-sage-deep">
                    Sealed
                  </span>
                </div>
              </div>

              <RevealGroup
                className="grid gap-6 border-t border-hairline/70 pt-6 sm:grid-cols-3"
                stagger={0.08}
                delay={0.12}
                amount={0.1}
                once
              >
                {journey.map(({ icon: Icon, label, body }) => (
                  <RevealItem key={label} variant="up" y={10}>
                    <div className="flex gap-3 sm:block">
                      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-sage/25 text-sage-deep">
                        <Icon className="h-3.5 w-3.5" strokeWidth={1.5} />
                      </span>
                      <div className="sm:mt-3">
                        <h4 className="font-serif text-base text-charcoal">
                          {label}
                        </h4>
                        <p className="mt-1 text-[11px] leading-relaxed text-muted-gray">
                          {body}
                        </p>
                      </div>
                    </div>
                  </RevealItem>
                ))}
              </RevealGroup>

              <p className="font-serif text-base italic leading-relaxed text-charcoal-muted">
                Private from the first word to the last.
              </p>
            </div>
          </Reveal>

          <div className="flex flex-col justify-center lg:col-span-5">
            <Reveal variant="right" y={14} blur={false} once>
              <span className="eyebrow inline-flex items-center gap-2">
                <ShieldCheck
                  aria-hidden="true"
                  className="h-3.5 w-3.5"
                  strokeWidth={1.5}
                />
                End-to-end encryption
              </span>
            </Reveal>

            <AnimatedText
              as="h2"
              mode="fade"
              once={false}
              delay={0.08}
              className="mt-6 font-serif text-[38px] leading-[1.08] tracking-tight text-charcoal sm:text-5xl lg:text-[56px]"
              lines={[
                [{ text: "Your words stay" }],
                [
                  {
                    text: "between you",
                    italic: true,
                    className: "text-sage-deep",
                  },
                  { text: " and you." },
                ],
              ]}
            />

            <Reveal
              variant="right"
              y={14}
              blur={false}
              delay={0.14}
              once
              className="mt-6"
            >
              <p className="max-w-lg text-sm font-light leading-relaxed text-charcoal-muted sm:text-base">
                Your entries are end-to-end encrypted, so what you write stays
                between you and your journal. Only you can read it.
              </p>
            </Reveal>

            <RevealGroup
              className="mt-8 space-y-4"
              stagger={0.08}
              delay={0.2}
              amount={0.1}
              once
            >
              {promises.map(({ icon: Icon, title, body }) => (
                <RevealItem key={title} variant="right" x={16}>
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-sage/25 bg-paper text-sage-deep">
                      <Icon className="h-4 w-4" strokeWidth={1.5} />
                    </span>
                    <div>
                      <h3 className="font-serif text-base text-charcoal">
                        {title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-charcoal-muted">
                        {body}
                      </p>
                    </div>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>

            <Reveal
              variant="fade"
              y={10}
              blur={false}
              delay={0.3}
              once
              className="mt-9"
            >
              <Link to="/auth?mode=register" className="btn-primary group">
                <span>Start writing privately</span>
                <ArrowRight
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
