import type { FormEvent } from "react";
import { useState } from "react";
import { FaArrowUpRightFromSquare, FaPaperPlane } from "react-icons/fa6";

const recipient = "me@muojoba.com";

export function Form() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const subject = `Message from ${name.trim()}`;
    const body = `Name: ${name.trim()}\n\n${message.trim()}`;
    const mailto = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.assign(mailto);
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <label className="form-field">
        <span className="form-label">Your name</span>
        <input
          autoComplete="name"
          name="name"
          onChange={(event) => setName(event.target.value)}
          placeholder="e.g. Alex Morgan"
          required
          type="text"
          value={name}
        />
      </label>

      <label className="form-field">
        <span className="form-label">Your message</span>
        <textarea
          name="message"
          onChange={(event) => setMessage(event.target.value)}
          placeholder="What would you like to talk about?"
          required
          rows={5}
          value={message}
        />
      </label>

      <button className="form-submit" type="submit">
        <FaPaperPlane aria-hidden="true" />
        Open email to send
        <FaArrowUpRightFromSquare aria-hidden="true" />
      </button>
      <p className="form-note">
        This opens your email app with your message ready. You’ll send it from there.
      </p>
    </form>
  );
}
