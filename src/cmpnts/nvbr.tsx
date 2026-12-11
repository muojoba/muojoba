import type { ReactNode } from "react";
import "../styl/nvbr.css";

export interface NavItem {
  label: string;
  href: string;
}

export interface NvbrProps {
  items?: NavItem[];
  /** href of the currently active item, highlights it */
  active?: string;
  /** Replaces the default planet mark in the round logo button */
  logo?: ReactNode;
  logoHref?: string;
  cta?: NavItem;
}

const defaultItems: NavItem[] = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Playground", href: "#playground" },
  { label: "Resource", href: "#resource" },
];

export function Nvbr({
  items = defaultItems,
  active,
  logo = <h1>muojoba &copy;</h1>,
  logoHref = "/",
  cta = { label: "me@muojoba.com", href: "mailto:me@muojoba.com" },
}: NvbrProps) {
  return (
    <header className="nvbr-wrap">
      <nav className="nvbr" aria-label="Main">
        <a className="nvbr-logo" href={logoHref} aria-label="Home">
          {logo}
        </a>

        <ul className="nvbr-items">
          {items.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="nvbr-link"
                aria-current={active === item.href ? "page" : undefined}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <a className="nvbr-cta" href={cta.href}>
          {cta.label}
        </a>
      </nav>
    </header>
  );
}

export default Nvbr;