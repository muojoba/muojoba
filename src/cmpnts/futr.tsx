import { FaGithub, FaArrowUpRightFromSquare, FaInstagram, FaReddit } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import "../styl/_global.css";

export function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="site-footer">
            <div className="site-footer-inner">
                <a className="site-footer-brand" href="https://me.muojoba.com">
                    muojoba<span>.</span>
                </a>
                <p className="site-footer-note">Made with care by Mustapha Abba.</p>
                <nav className="site-footer-links" aria-label="Footer links">
                    <a href="https://github.com/muojoba/muojoba" target="_blank" rel="noreferrer">
                        <FaGithub aria-hidden="true" />
                        GitHub
                        <FaArrowUpRightFromSquare className="site-footer-external" aria-hidden="true" />
                    </a>
                    <a href="https://www.instagram.com/muojoba_" target="_blank" rel="noreferrer">
                        <FaInstagram aria-hidden="true" />
                        Instagram
                        <FaArrowUpRightFromSquare className="site-footer-external" aria-hidden="true" />
                    </a>
                    <a href="https://www.reddit.com/user/muojoba" target="_blank" rel="noreferrer">
                        <FaReddit aria-hidden="true" />
                        Reddit
                        <FaArrowUpRightFromSquare className="site-footer-external" aria-hidden="true" />
                    </a>
                    <a href="mailto:me@muojoba.com">
                        <MdEmail aria-hidden="true" />
                        Email
                    </a>
                </nav>
                <p className="site-footer-copyright">&copy; {year} Muojoba</p>
            </div>
        </footer>
    );
}