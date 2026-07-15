import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const items = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience and Internships" },
  { id: "portfolio", label: "Work" },
  { id: "contact", label: "Contact" },
];

const NAVBAR_HEIGHT = 80;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = items
      .map((i) => document.getElementById(i.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      {
        rootMargin: `-${NAVBAR_HEIGHT}px 0px -50% 0px`,
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;

    const y =
      el.getBoundingClientRect().top +
      window.pageYOffset -
      NAVBAR_HEIGHT;

    window.scrollTo({ top: y, behavior: "smooth" });
    setOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-5 right-6 z-50 transition-all duration-300
          rounded-full hidden md:block
          ${scrolled
            ? "backdrop-blur-xl border border-white/10 shadow-lg"
            : "backdrop-blur-xl"
          }
        `}
        style={{
          background:
            "linear-gradient(90deg, #e5e7eb, #d1d5db, #9ca3af)",
        }}
      >
        <nav className="px-16 lg:px-20 py-3">
          <ul className="flex items-center gap-10 lg:gap-14">
            {items.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id} className="relative">
                  <button
                    onClick={() => scrollTo(item.id)}
                    className="text-sm lg:text-base text-black font-semibold transition-transform duration-200 hover:scale-110"
                  >
                    {item.label}
                  </button>

                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute -bottom-1 left-0 right-0 h-[2px] bg-black rounded-full"
                    />
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </motion.header>

      <div className="fixed top-5 right-6 z-50 md:hidden">
        <button
          onClick={() => setOpen(true)}
          className="p-3 rounded-full backdrop-blur-xl shadow-lg"
          style={{
            background:
              "linear-gradient(90deg, #e5e7eb, #d1d5db, #9ca3af)",
          }}
        >
          <Menu size={22} className="text-black" />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black z-40"
              onClick={() => setOpen(false)}
            />

            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween" }}
              className="fixed top-0 right-0 h-screen w-72 z-50
                backdrop-blur-xl shadow-2xl flex flex-col pt-24 px-8"
              style={{
                background:
                  "linear-gradient(180deg, #e5e7eb, #d1d5db, #9ca3af)",
              }}
            >
              <button
                onClick={() => setOpen(false)}
                className="absolute top-6 right-6"
              >
                <X size={24} className="text-black" />
              </button>

              <ul className="flex flex-col gap-8">
                {items.map((item) => (
                  <li key={item.id}>
                    <button
                      onClick={() => scrollTo(item.id)}
                      className={`text-lg font-semibold text-black ${active === item.id ? "underline" : ""
                        }`}
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
