import { useState } from "react";
import { Mail, MapPin, Phone, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { PROFILE } from "../data.js";
import { request } from "../api.js";
import { GitHubIcon, LinkedInIcon } from "./Icons.jsx";

const empty = { name: "", email: "", message: "", website: "" };
const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

export default function Contact() {
  const [form, setForm] = useState(empty);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [msg, setMsg] = useState("");

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (name.length < 2) return fail("Please enter your name.");
    if (!emailOk(email)) return fail("Please enter a valid email.");
    if (message.length < 10) return fail("Message must be at least 10 letters.");

    setStatus("sending");
    setMsg("");
    try {
      await request("/contact", {
        method: "POST",
        body: JSON.stringify({ name, email, message, website: form.website }),
      });
      setStatus("sent");
      setMsg("Thank you! Your message is saved. I will reply soon.");
      setForm(empty);
    } catch (err) {
      setStatus("error");
      setMsg(
        err.status
          ? err.message
          : "Cannot reach the server right now. Please email me directly.",
      );
    }
  };

  const fail = (text) => {
    setStatus("error");
    setMsg(text);
  };

  return (
    <div className="contact-grid">
      <div className="contact-info">
        <a className="info-card glass spot" href={`mailto:${PROFILE.email}`}>
          <span className="ic"><Mail size={20} /></span>
          <span>
            <small>Email</small>
            <b>{PROFILE.email}</b>
          </span>
        </a>
        {PROFILE.showPhone && (
          <a className="info-card glass spot" href={`tel:${PROFILE.phone.replace(/\s/g, "")}`}>
            <span className="ic"><Phone size={20} /></span>
            <span>
              <small>Phone</small>
              <b>{PROFILE.phone}</b>
            </span>
          </a>
        )}
        <div className="info-card glass spot">
          <span className="ic"><MapPin size={20} /></span>
          <span>
            <small>Location</small>
            <b>{PROFILE.location}</b>
          </span>
        </div>
        <div className="social-row">
          <a className="social glass" href={PROFILE.github} target="_blank" rel="noreferrer" aria-label="GitHub">
            <GitHubIcon size={20} />
          </a>
          <a className="social glass" href={PROFILE.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <LinkedInIcon size={20} />
          </a>
        </div>
      </div>

      <form className="contact-form glass spot" onSubmit={submit} noValidate>
        <h3>Send me a message</h3>
        <label>
          Your name
          <input name="name" value={form.name} onChange={change} placeholder="Your name" maxLength={80} autoComplete="name" />
        </label>
        <label>
          Your email
          <input name="email" type="email" value={form.email} onChange={change} placeholder="you@example.com" maxLength={120} autoComplete="email" />
        </label>
        <label>
          Message
          <textarea name="message" rows={5} value={form.message} onChange={change} placeholder="Hi Rayyan, I would like to talk about..." maxLength={2000} />
        </label>

        {/* Hidden trap for spam bots. Real people never see or fill this. */}
        <input className="hp" name="website" value={form.website} onChange={change} tabIndex={-1} autoComplete="off" aria-hidden="true" />

        <button className="btn primary" type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending..." : "Send message"}
          <Send size={16} />
        </button>

        {msg && (
          <p className={`form-note ${status}`} role="status">
            {status === "sent" ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
            {msg}
          </p>
        )}
      </form>
    </div>
  );
}
