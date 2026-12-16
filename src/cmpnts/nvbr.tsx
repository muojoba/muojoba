import type { ReactNode } from "react";
import "../styl/_global.css";

export interface NavItem {
  label: string;
  href: string;
}

export interface NvbrProps {
  items?: NavItem[];
  active?: string;
  logo?: ReactNode;
  logoHref?: string;
  cta?: NavItem;
}

const defaultItems: NavItem[] = [
  { label: "Portfolio", href: "https://me.muojoba.com" },
  { label: "Links", href: "https://links.muojoba.com" },
  { label: "Labs", href: "https://labs.muojoba.com" },
];

export function Nvbr({
  items = defaultItems,
  active,
  logo = <h1>muojoba</h1>,
  logoHref = "/",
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
      </nav>
    </header>
  );
}

export default Nvbr;