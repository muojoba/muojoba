import { createRoot } from "react-dom/client";
import Nav from "../../cmpnts/nvbr.js";
import { FaGithub, FaTelegram, FaInstagram, FaLinkedin, FaReddit } from "react-icons/fa6";
import { FaEnvelope } from "react-icons/fa";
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
                    <button style={{ background: "linear-gradient(135deg, #0077B6, #00BFFF)", color: "white" }}>
                        <a href="https://t.me/muojoba" target="_blank" rel="noopener noreferrer">
                            <FaTelegram />
                            <p>Telegram</p>
                        </a>
                    </button>
                    <button style={{ background: "linear-gradient(135deg, #333, #555)", color: "white" }}>
                        <a href="https://github.com/muojoba" target="_blank" rel="noopener noreferrer">
                            <FaGithub />
                            <p>GitHub</p>
                        </a>
                    </button>
                    <button style={{ background: "linear-gradient(135deg, #0077B6, #00BFFF)", color: "white" }}>
                        <a href="https://linkedin.com/in/muojoba" target="_blank" rel="noopener noreferrer">
                            <FaLinkedin />
                            <p>LinkedIn</p>
                        </a>
                    </button>
                    <button style={{ background: "linear-gradient(135deg, #833AB4, #FD1D1D, #FCAF45)", color: "white" }}>
                        <a href="https://instagram.com/muojoba_" target="_blank" rel="noopener noreferrer">
                            <FaInstagram />
                            <p>Instagram</p>
                        </a>
                    </button>
                    <button style={{ background: "linear-gradient(135deg, #000000, #FFFFFF)", color: "white" }}>
                        <a href="mailto:muojoba@gmail.com" target="_blank" rel="noopener noreferrer">
                            <FaEnvelope />
                            <p>Email</p>
                        </a>
                    </button>
                    <button style={{ background: "linear-gradient(135deg, #FF4500, #FFD700)", color: "white" }}>
                        <a href="https://reddit.com/u/muojoba" target="_blank" rel="noopener noreferrer">
                            <FaReddit />
                            <p>Reddit</p>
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