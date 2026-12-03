import { AnimatePresence, motion } from "framer-motion";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { tokens } from "../../tokens";

const pageTransition = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
};

const navigation = [
  { label: "Explorer", to: "/", end: true },
  { label: "About", to: "/about", end: false },
  { label: "Settings", to: "/settings", end: false },
];

function OrbitalMark() {
  return (
    <span
      className={`flex h-10 w-10 shrink-0 items-center justify-center ${tokens.radius.md}`}
      style={{
        backgroundColor: tokens.color.accent,
        color: tokens.color.onAccent,
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 40 40"
        className="h-7 w-7"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <ellipse cx="20" cy="20" rx="16" ry="7" transform="rotate(-28 20 20)" />
        <circle cx="20" cy="20" r="8" />
        <circle cx="20" cy="20" r="2.5" fill="currentColor" stroke="none" />
        <path d="M20 4v4M20 32v4M4 20h4M32 20h4" opacity="0.7" />
      </svg>
    </span>
  );
}

export default function Layout() {
  const location = useLocation();

  return (
    <div
      className="flex min-h-screen flex-col"
      style={{
        backgroundColor: tokens.color.background,
        color: tokens.color.text,
        fontFamily: tokens.font.body,
      }}
    >
      <header
        className={`relative z-20 border-b ${tokens.shadow.sm}`}
        style={{
          backgroundColor: tokens.color.primary,
          borderColor: tokens.color.secondary,
          color: tokens.color.onPrimary,
        }}
      >
        <div
          className={`${tokens.spacing.container} flex w-full flex-wrap items-center justify-between gap-3 py-3 sm:flex-nowrap`}
        >
          <NavLink
            to="/"
            className="flex min-w-0 items-center gap-3 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
            aria-label="God's Eye explorer"
          >
            <OrbitalMark />
            <span className="min-w-0">
              <span
                className="block truncate text-base font-semibold tracking-widest sm:text-lg"
                style={{ fontFamily: tokens.font.heading }}
              >
                GOD&apos;S EYE
              </span>
              <span className="hidden text-xs font-medium uppercase tracking-widest sm:block">
                Spatial explorer
              </span>
            </span>
          </NavLink>

          <nav
            aria-label="Primary navigation"
            className="flex max-w-full items-center gap-1 overflow-x-auto sm:gap-2"
          >
            {navigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={`whitespace-nowrap px-3 py-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 sm:px-4 ${tokens.radius.sm}`}
                style={({ isActive }) => ({
                  backgroundColor: isActive
                    ? tokens.color.accent
                    : tokens.color.secondary,
                  color: isActive
                    ? tokens.color.onAccent
                    : tokens.color.onSecondary,
                })}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main
        id="main-content"
        className="relative flex min-h-0 flex-1 flex-col"
        style={{ backgroundColor: tokens.color.background }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={location.pathname}
            variants={pageTransition}
            initial="initial"
            animate="animate"
            exit="exit"
            className="flex min-h-0 w-full flex-1 flex-col"
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      <footer
        className="relative z-20 border-t"
        style={{
          backgroundColor: tokens.color.primary,
          borderColor: tokens.color.secondary,
          color: tokens.color.onPrimary,
        }}
      >
        <div
          className={`${tokens.spacing.container} flex w-full flex-col gap-2 py-4 text-xs sm:flex-row sm:items-center sm:justify-between`}
        >
          <p>
            <span
              className="font-semibold"
              style={{ fontFamily: tokens.font.heading }}
            >
              God&apos;s Eye
            </span>
            {" · "}
            Open-source spatial exploration
          </p>
          <p>Explicitly authorized public feeds. No invented coverage.</p>
        </div>
      </footer>
    </div>
  );
}
