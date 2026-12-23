import { HeroContext } from "../cms/hero";
import { useContext, useState, type FormEvent } from "react";
import { FiSend, FiDownload, FiArrowUpRight, FiFileText } from "react-icons/fi";
import Title from "../components/SectionDivider";
import { socialLinks } from "../data/profile";
export default function Contact() {
  const profile = useContext(HeroContext);
  const [status, setStatus] = useState("");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("Sending…");
    try {
      const res = await fetch("https://formspree.io/f/movjoolk", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw Error();
      form.reset();
      setStatus("Thanks! Your message was sent.");
    } catch {
      setStatus(
        "Message could not be sent. Please try again or email me directly.",
      );
    }
  }
  const sending = status === "Sending…";
  return (
    <section id="contact" className="wrap">
      <header>
        <Title title="Get in touch" />
        <p>Have an internship opportunity or a project in mind?</p>
      </header>
      <div className="contact-grid">
        <div className="contact-card">
          <h3>Find me</h3>
          {socialLinks.map(({ icon: Icon, label, detail, href, color }) => (
            <a key={label} className="contact-link" href={href}>
              <Icon style={{ color }} />
              <span>
                <strong>{label}</strong>
                <small>{detail}</small>
              </span>
              <FiArrowUpRight />
            </a>
          ))}
          <a className="contact-link" href={profile.cv} download>
            <FiFileText />
            <span>
              <strong>Download CV</strong>
              <small>{profile.name} {profile.highlight} &middot; PDF</small>
            </span>
            <FiDownload />
          </a>
        </div>
        <form className="contact-card" onSubmit={submit}>
          <h3>Send a message</h3>
          <fieldset disabled={sending} className="grid gap-5">
            <div className="contact-fields">
              <label>
                Name
                <input name="name" placeholder="Your name" autoComplete="name" required />
              </label>
              <label>
                Email
                <input name="email" placeholder="you@example.com" type="email" autoComplete="email" required />
              </label>
            </div>
            <label>
              Message
              <textarea name="message" placeholder="What would you like to discuss?" rows={4} required />
            </label>
            <button className="btn primary">
              {sending ? "Sending\u2026" : "Send message"}
              <FiSend />
            </button>
          </fieldset>
          <p role="status">{status}</p>
        </form>
      </div>
    </section>
  );
}
