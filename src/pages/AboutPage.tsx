import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  fadeIn,
  fadeInUp,
  scaleIn,
  slideInRight,
  staggerContainer,
} from "../animations";
import { tokens } from "../tokens";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

const principles = [
  {
    title: "Authorization before access",
    body: "A feed belongs in the explorer only when its operator or publisher documents that it is intended for public viewing. A reachable endpoint alone is not permission.",
  },
  {
    title: "Coverage without invention",
    body: "The directory shows what can be sourced and attributed. It does not fill gaps with predicted cameras, simulated video, or claims of worldwide coverage.",
  },
  {
    title: "Attribution stays visible",
    body: "Camera operators, geographic providers, imagery services, and terrain services retain their identities, licenses, and terms. God's Eye is an interface to their work, not a replacement for it.",
  },
  {
    title: "Keys remain the visitor's choice",
    body: "The open-data mode is keyless. Optional higher-detail services use a key supplied by the visitor and are never presented as a requirement for basic exploration.",
  },
  {
    title: "People before spectatorship",
    body: "Public availability does not make every use responsible. The explorer is for geographic orientation and discovery, not identifying people, tracking individuals, or monitoring private life.",
  },
  {
    title: "Failure remains visible",
    body: "Streams go offline, locations change, and providers impose quotas. Those states should be explained honestly rather than hidden behind placeholder footage or indefinite loading.",
  },
];

const sources = [
  {
    name: "CesiumJS and map providers",
    detail:
      "CesiumJS supplies the globe-rendering foundation. Imagery, terrain, and related map content remain subject to the attribution and terms of the providers that supply them.",
  },
  {
    name: "Open geographic data",
    detail:
      "Place names and geographic context come from open or explicitly configured providers. Their licenses and source attribution travel with the experience rather than being treated as project-owned data.",
  },
  {
    name: "Documented public-camera publishers",
    detail:
      "Camera entries originate with operators and open-data catalogs that describe public access. Availability, permitted use, location precision, and stream format can differ from one publisher to another.",
  },
  {
    name: "Optional Google services",
    detail:
      "Where high-detail mode is supported, a visitor may supply a single Google key. That mode remains subject to Google's terms, quotas, billing settings, and network availability.",
  },
];

const limitations = [
  "A listed camera is not a guarantee of live video. Streams can be offline, rate-limited, moved, discontinued, or incompatible with the current browser.",
  "Coverage is uneven and incomplete. Empty areas mean that no verified entry is available, not that no cameras exist there.",
  "Published coordinates may be approximate. Do not treat a pin as evidence of an exact installation, a current viewpoint, or a particular field of view.",
  "God's Eye is not an emergency-information, navigation, identification, or law-enforcement service. Verify consequential information with the responsible source.",
  "Third-party imagery and geocoding can change independently of this project. Provider quotas and local key restrictions may affect optional detail without affecting the keyless mode.",
];

const contributionSteps = [
  {
    step: "01",
    title: "Verify the source",
    body: "Include the operator's public documentation, attribution, relevant terms, and enough context for another contributor to reproduce the check.",
  },
  {
    step: "02",
    title: "Keep the change focused",
    body: "Correct one source or address one reproducible issue at a time. Never commit access tokens, private stream addresses, credentials, or personal information.",
  },
  {
    step: "03",
    title: "Explain the edge cases",
    body: "Document unavailable feeds, approximate locations, attribution requirements, and keyless behavior so a contribution does not turn uncertainty into a stronger claim.",
  },
];

export function AboutPage() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <main
      className="min-h-screen text-base leading-relaxed"
      style={{
        backgroundColor: tokens.color.background,
        color: tokens.color.text,
        fontFamily: tokens.font.body,
      }}
    >
      <motion.header
        {...fadeIn}
        style={{
          backgroundColor: tokens.color.primary,
          color: tokens.color.onPrimary,
        }}
      >
        <div
          className={`${tokens.spacing.container} ${tokens.spacing.section} flex flex-col ${tokens.spacing.gap}`}
        >
          <p className="text-sm font-semibold uppercase tracking-wide">
            About / God's Eye
          </p>
          <h1
            id="about-title"
            className="text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl"
            style={{ fontFamily: tokens.font.heading }}
          >
            Look farther without looking past consent.
          </h1>
          <p className="text-lg leading-relaxed sm:text-xl">
            God's Eye is an open-source spatial explorer for a 3D Earth and a
            carefully bounded directory of explicitly authorized public-camera
            feeds. The globe is an instrument for discovery; it is not a claim
            of total visibility.
          </p>
          <nav
            aria-label="About page shortcuts"
            className={`flex flex-wrap items-center ${tokens.spacing.gap}`}
          >
            <a className="font-semibold underline" href="/">
              Return to the explorer
            </a>
            <a className="font-semibold underline" href="/settings">
              Review local provider settings
            </a>
          </nav>
        </div>
      </motion.header>

      <motion.div
        {...staggerContainer}
        className={`${tokens.spacing.container} ${tokens.spacing.section} flex flex-col ${tokens.spacing.gap}`}
      >
        <motion.section
          ref={ref}
          variants={fadeUp}
          initial="hidden"
          animate={isInView ? "show" : "hidden"}
          aria-labelledby="purpose-title"
          className={`grid lg:grid-cols-2 ${tokens.spacing.gap}`}
        >
          <div className={`flex flex-col ${tokens.spacing.gap}`}>
            <p className="text-sm font-semibold uppercase tracking-wide">
              Project purpose
            </p>
            <h2
              id="purpose-title"
              className="text-3xl font-semibold leading-tight sm:text-4xl"
              style={{ fontFamily: tokens.font.heading }}
            >
              A geographic interface with a narrow, legible promise.
            </h2>
          </div>
          <div className={`flex flex-col ${tokens.spacing.gap}`}>
            <p>
              The project connects place discovery, camera context, and public
              feeds without suggesting that every point on Earth is observable.
              A camera pin represents a documented source, its known location,
              and its present availability—not continuous surveillance.
            </p>
            <p>
              Open-data exploration remains the baseline. Enhanced providers
              are optional, visitor-configured, and separable from the core
              experience, so adding detail never quietly becomes adding a
              required account.
            </p>
          </div>
        </motion.section>

        <motion.section
          {...fadeInUp}
          aria-labelledby="principles-title"
          className={`flex flex-col ${tokens.spacing.gap}`}
        >
          <div className={`flex flex-col ${tokens.spacing.gap}`}>
            <p className="text-sm font-semibold uppercase tracking-wide">
              Operating principles
            </p>
            <h2
              id="principles-title"
              className="text-3xl font-semibold leading-tight sm:text-4xl"
              style={{ fontFamily: tokens.font.heading }}
            >
              Constraints are part of the product.
            </h2>
          </div>
          <div className={`grid md:grid-cols-2 lg:grid-cols-3 ${tokens.spacing.gap}`}>
            {principles.map((principle) => (
              <motion.article
                {...fadeInUp}
                key={principle.title}
                className={`${tokens.spacing.card} ${tokens.radius.lg} ${tokens.shadow.sm} flex flex-col border ${tokens.spacing.gap}`}
                style={{
                  backgroundColor: tokens.color.surface,
                  borderColor: tokens.color.border,
                  color: tokens.color.cardForeground,
                }}
              >
                <h3
                  className="text-xl font-semibold leading-tight"
                  style={{ fontFamily: tokens.font.heading }}
                >
                  {principle.title}
                </h3>
                <p>{principle.body}</p>
              </motion.article>
            ))}
          </div>
        </motion.section>

        <motion.section
          {...fadeInUp}
          aria-labelledby="honesty-title"
          className={`${tokens.spacing.card} ${tokens.radius.xl} grid lg:grid-cols-2 ${tokens.spacing.gap}`}
          style={{
            backgroundColor: tokens.color.primary,
            color: tokens.color.onPrimary,
          }}
        >
          <div className={`flex flex-col ${tokens.spacing.gap}`}>
            <p className="text-sm font-semibold uppercase tracking-wide">
              Feed honesty
            </p>
            <h2
              id="honesty-title"
              className="text-3xl font-semibold leading-tight sm:text-4xl"
              style={{ fontFamily: tokens.font.heading }}
            >
              A pin is a lead, not a promise of video.
            </h2>
          </div>
          <div className={`flex flex-col ${tokens.spacing.gap}`}>
            <p>
              God's Eye does not probe devices, scan open ports, guess stream
              paths, bypass authentication, or treat a successful globe tile
              request as evidence of camera access. Eligibility begins with
              public documentation, not technical reachability.
            </p>
            <p>
              When a feed fails, the truthful result is that it is unavailable
              or cannot currently be verified. The interface should not replace
              it with a recording, imply a live view, or silently broaden the
              location to make coverage appear denser.
            </p>
          </div>
        </motion.section>

        <div className={`grid lg:grid-cols-2 ${tokens.spacing.gap}`}>
          <motion.section
            {...slideInRight}
            aria-labelledby="sources-title"
            className={`${tokens.spacing.card} ${tokens.radius.xl} ${tokens.shadow.sm} flex flex-col border ${tokens.spacing.gap}`}
            style={{
              backgroundColor: tokens.color.surface,
              borderColor: tokens.color.border,
              color: tokens.color.cardForeground,
            }}
          >
            <div className={`flex flex-col ${tokens.spacing.gap}`}>
              <p
                className="text-sm font-semibold uppercase tracking-wide"
                style={{ color: tokens.color.accent }}
              >
                Data sources
              </p>
              <h2
                id="sources-title"
                className="text-2xl font-semibold leading-tight sm:text-3xl"
                style={{ fontFamily: tokens.font.heading }}
              >
                Know where the view comes from.
              </h2>
            </div>
            <div className={`flex flex-col ${tokens.spacing.gap}`}>
              {sources.map((source) => (
                <article
                  key={source.name}
                  className={`flex flex-col border-t ${tokens.spacing.gap}`}
                  style={{ borderColor: tokens.color.border }}
                >
                  <h3
                    className="text-lg font-semibold leading-tight"
                    style={{ fontFamily: tokens.font.heading }}
                  >
                    {source.name}
                  </h3>
                  <p>{source.detail}</p>
                </article>
              ))}
            </div>
          </motion.section>

          <motion.section
            {...fadeInUp}
            aria-labelledby="limitations-title"
            className={`${tokens.spacing.card} ${tokens.radius.xl} flex flex-col ${tokens.spacing.gap}`}
            style={{
              backgroundColor: tokens.color.muted,
              color: tokens.color.mutedForeground,
            }}
          >
            <div className={`flex flex-col ${tokens.spacing.gap}`}>
              <p className="text-sm font-semibold uppercase tracking-wide">
                Limitations and responsible use
              </p>
              <h2
                id="limitations-title"
                className="text-2xl font-semibold leading-tight sm:text-3xl"
                style={{ fontFamily: tokens.font.heading }}
              >
                Read absence and uncertainty correctly.
              </h2>
            </div>
            <ul className={`flex flex-col ${tokens.spacing.gap}`}>
              {limitations.map((limitation) => (
                <li
                  key={limitation}
                  className="border-t"
                  style={{ borderColor: tokens.color.border }}
                >
                  {limitation}
                </li>
              ))}
            </ul>
          </motion.section>
        </div>

        <motion.section
          {...scaleIn}
          id="contribute"
          aria-labelledby="contribute-title"
          className={`${tokens.spacing.card} ${tokens.radius.xl} ${tokens.shadow.md} flex flex-col border ${tokens.spacing.gap}`}
          style={{
            backgroundColor: tokens.color.surface,
            borderColor: tokens.color.border,
            color: tokens.color.cardForeground,
          }}
        >
          <div className={`flex flex-col ${tokens.spacing.gap}`}>
            <p
              className="text-sm font-semibold uppercase tracking-wide"
              style={{ color: tokens.color.accent }}
            >
              Contribution route
            </p>
            <h2
              id="contribute-title"
              className="text-3xl font-semibold leading-tight sm:text-4xl"
              style={{ fontFamily: tokens.font.heading }}
            >
              Improve the directory without weakening its boundaries.
            </h2>
            <p>
              Start in the repository's issue tracker with a reproducible
              problem or a documented public source. Discuss substantial
              changes before implementation, then submit a focused pull request
              that preserves attribution, keyless operation, and honest
              unavailable states.
            </p>
          </div>

          <div className={`grid md:grid-cols-3 ${tokens.spacing.gap}`}>
            {contributionSteps.map((item) => (
              <article
                key={item.step}
                className={`flex flex-col border-t ${tokens.spacing.gap}`}
                style={{ borderColor: tokens.color.border }}
              >
                <p
                  className="text-sm font-semibold uppercase tracking-wide"
                  style={{ color: tokens.color.accent }}
                >
                  {item.step}
                </p>
                <h3
                  className="text-xl font-semibold leading-tight"
                  style={{ fontFamily: tokens.font.heading }}
                >
                  {item.title}
                </h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>

          <div className={`flex flex-wrap ${tokens.spacing.gap}`}>
            <a
              className="font-semibold underline"
              href="/"
              style={{ color: tokens.color.accent }}
            >
              Explore the keyless globe
            </a>
            <a
              className="font-semibold underline"
              href="/settings"
              style={{ color: tokens.color.accent }}
            >
              Configure optional access
            </a>
          </div>
        </motion.section>

        <motion.p {...fadeInUp} className="text-lg font-medium">
          Built for orientation, context, and accountable exploration—not
          surveillance.
        </motion.p>
      </motion.div>
    </main>
  );
}

export default AboutPage;
