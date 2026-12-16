import { createRoot } from "react-dom/client";
import Nav from "../../cmpnts/nvbr.js";
import { FaGithub, FaTelegram, FaInstagram, FaLinkedin } from "react-icons/fa6";
import "./lnks.css";

export default function Links() {
    return (
        <><div className="header">
            <Nav />
        </div><div className="links">
                <div className="links-banner">
                    <img src="https://github.com/muojoba/muojoba/raw/main/assets/hero-dark.svg" alt="Avatar" className="profile-banner" />
                </div>
                <p>Catch me @ my links below:</p>
                <div className="links-container">
                    <button>
                        <a href="https://t.me/muojoba" target="_blank" rel="noopener noreferrer">
                            <FaTelegram />
                            Telegram
                        </a>
                    </button>
                    <button>
                        <a href="https://github.com/muojoba" target="_blank" rel="noopener noreferrer">
                            <FaGithub />
                            GitHub
                        </a>
                    </button>
                    <button>
                        <a href="https://linkedin.com/in/muojoba" target="_blank" rel="noopener noreferrer">
                            <FaLinkedin />
                            LinkedIn
                        </a>
                    </button>
                    <button>
                        <a href="https://instagram.com/muojoba" target="_blank" rel="noopener noreferrer">
                            <FaInstagram />
                            Instagram
                        </a>
                    </button>
                </div>
            </div></>
    )
}

const app = document.getElementById("app");

if (!app) {
    throw new Error('Missing root element with id "app".');
}

createRoot(app).render(<Links />);