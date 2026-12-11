import { createRoot } from "react-dom/client";
import {
  FaArrowUpRightFromSquare,
  FaEnvelope,
  FaGithub,
  FaGlobe,
} from "react-icons/fa6";
import "../styl/_global.css";
import "../styl/main.css";

const links = [
  {
    label: "Visit my website",
    detail: "More about me and what I do",
    href: "https://me.muojoba.com",
    Icon: FaGlobe,
    featured: true,
  },
  {
    label: "Explore Muojoba on GitHub",
    detail: "Source code and project updates",
    href: "https://github.com/muojoba/muojoba",
    Icon: FaGithub,
    featured: false,
  },
  {
    label: "Send me an email",
    detail: "Let's start a conversation",
    href: "mailto:me@muojoba.com",
    Icon: FaEnvelope,
    featured: false,
  },
];

function Main() {
  return (
    <main className="link-page">
      <div className="link-card">
        <div className="card-cover" aria-hidden="true">
          <span className="cover-orbit cover-orbit-one" />
          <span className="cover-orbit cover-orbit-two" />
          <span className="cover-star cover-star-one">✳</span>
          <span className="cover-star cover-star-two">✳</span>
          <span className="cover-wordmark">M<span>.</span></span>
        </div>

        <section className="profile" aria-labelledby="profile-name">
          <div className="avatar" aria-hidden="true">
            <span>MA</span>
            <span className="avatar-status" />
          </div>
          <p className="profile-kicker">MUOJOBA · PERSONAL LINKS</p>
          <h1 id="profile-name">Mustapha Abba</h1>
          <p className="profile-bio">
            Curious mind, lifelong learner. Here’s where you can find me around the web.
          </p>
        </section>

        <nav className="profile-links" aria-label="Find Mustapha online">
          {links.map(({ label, detail, href, Icon, featured }) => (
            <a
              className={`profile-link${featured ? " profile-link-featured" : ""}`}
              href={href}
              key={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noreferrer" : undefined}
            >
              <span className="link-icon"><Icon aria-hidden="true" /></span>
              <span className="link-copy">
                <span className="link-label">{label}</span>
                <span className="link-detail">{detail}</span>
              </span>
              <FaArrowUpRightFromSquare className="link-arrow" aria-hidden="true" />
            </a>
          ))}
        </nav>

        <footer className="card-footer">
          <a className="footer-brand" href="https://me.muojoba.com" aria-label="Muojoba website">
            muojoba<span>.</span>
          </a>
          <span className="footer-divider" aria-hidden="true" />
          <p>Made with care by Mustapha</p>
        </footer>
      </div>
      <p className="page-note">A LITTLE CORNER OF THE INTERNET <span>✳</span></p>
    </main>
  );
}

const app = document.getElementById("app");

if (!app) {
  throw new Error('Missing root element with id "app".');
}

createRoot(app).render(<Main />);
