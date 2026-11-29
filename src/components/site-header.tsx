import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { buttonClass } from "@/components/button";
import { Mark } from "@/components/mark";
import { nav } from "@/content/site";

export function SiteHeader() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 md:px-8">
        <Link to="/" className="flex items-center gap-2.5 text-ink" aria-label="Clover Green Power, home">
          <motion.span whileHover={reduce ? undefined : { rotate: -8 }} className="inline-flex">
            <Mark />
          </motion.span>
          <span className="text-[0.95rem] font-semibold tracking-tight">Clover Green Power</span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {nav.map((item) => {
            const current = pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                to={item.href}
                aria-current={current ? "page" : undefined}
                className={`relative py-1 text-sm font-medium ${current ? "text-forest" : "text-ink hover:text-forest"}`}
              >
                {item.label}
                {current ? (
                  <motion.span
                    layoutId="nav-current"
                    className="absolute -bottom-1 left-0 right-0 h-px bg-forest"
                  />
                ) : null}
              </Link>
            );
          })}
          <Link to="/partnerships" className={buttonClass("solid")}>
            Partner With Us
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center text-ink lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.nav
            id="mobile-nav"
            className="overflow-hidden border-t border-line bg-white lg:hidden"
            aria-label="Mobile"
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduce ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
          >
            <div className="flex flex-col px-5 py-3">
              {nav.map((item, index) => {
                const current = pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <motion.div
                    key={item.href}
                    initial={reduce ? false : { opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: reduce ? 0 : index * 0.04 }}
                  >
                    <Link
                      to={item.href}
                      aria-current={current ? "page" : undefined}
                      className="block border-b border-line py-3 text-base font-medium text-ink"
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                );
              })}
              <Link to="/partnerships" className={`${buttonClass("solid")} mt-4 mb-2`}>
                Partner With Us
              </Link>
            </div>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
