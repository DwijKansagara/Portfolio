import { ArrowUpRight, Command, Menu, X } from "lucide-react";
import { motion } from "framer-motion";
import { SPRING_IMPULSE } from "./motion/motionConfig";

interface NavItem {
  id: string;
  label: string;
}

interface NavbarProps {
  items: readonly NavItem[];
  activeId: string;
  menuOpen: boolean;
  onToggleMenu: () => void;
  onNavigate: (id: string) => void;
  onOpenCommand: () => void;
}

export function Navbar({
  items,
  activeId,
  menuOpen,
  onToggleMenu,
  onNavigate,
  onOpenCommand,
}: NavbarProps) {
  return (
    <header className="navbar-shell">
      <div className="navbar wrap">
        <a
          className="brand"
          href="#home"
          onClick={(event) => {
            event.preventDefault();
            onNavigate("home");
          }}
          aria-label="Dwij Kansagara home"
        >
          dwij<span className="brand-mark" aria-hidden="true">.</span>
        </a>

        <nav
          id="navigation"
          className={menuOpen ? "navigation is-open" : "navigation"}
          aria-label="Main navigation"
        >
          {items.map((item) => {
            const isActive = activeId === item.id;
            return (
              <motion.button
                key={item.id}
                type="button"
                whileTap={{ scale: 0.94 }}
                transition={SPRING_IMPULSE}
                className={isActive ? "nav-pill is-active" : "nav-pill"}
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? "location" : undefined}
              >
                {item.label}
              </motion.button>
            );
          })}
        </nav>

        <div className="nav-actions">
          <motion.button
            type="button"
            whileTap={{ scale: 0.92 }}
            transition={SPRING_IMPULSE}
            className="command-trigger"
            onClick={onOpenCommand}
            aria-label="Open command menu"
          >
            <Command size={14} />
            <span>K</span>
          </motion.button>

          <motion.a
            whileTap={{ scale: 0.95 }}
            transition={SPRING_IMPULSE}
            className="nav-contact"
            href="#contact"
            onClick={(event) => {
              event.preventDefault();
              onNavigate("contact");
            }}
          >
            <span>Let’s talk</span>
            <ArrowUpRight size={14} />
          </motion.a>

          <button
            type="button"
            className="icon-button menu-toggle"
            onClick={onToggleMenu}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="navigation"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}
