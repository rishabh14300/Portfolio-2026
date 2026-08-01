import React, { useState } from "react";
import { FiArrowUpRight, FiCheck, FiCopy, FiSend } from "react-icons/fi";
import SectionHead from "./SectionHead";
import { contactData, sectionMeta, socials } from "../data/portfolioData";
import "../css/Contact.css";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const EMPTY = { name: "", email: "", subject: "", message: "" };

const Contact = () => {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [copied, setCopied] = useState(false);

  const update = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Required";
    if (!form.email.trim()) next.email = "Required";
    else if (!EMAIL_RE.test(form.email)) next.email = "That doesn't look valid";
    if (!form.message.trim()) next.message = "Required";
    else if (form.message.trim().length < 12) next.message = "A little more detail?";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;

    setStatus("sending");

    // With no backend configured, hand off to the visitor's mail client.
    if (!contactData.formEndpoint) {
      const subject = encodeURIComponent(
        form.subject || `Portfolio enquiry from ${form.name}`
      );
      const body = encodeURIComponent(
        `${form.message}\n\n— ${form.name}\n${form.email}`
      );
      window.location.href = `mailto:${contactData.email}?subject=${subject}&body=${body}`;
      setStatus("sent");
      setForm(EMPTY);
      window.setTimeout(() => setStatus("idle"), 6000);
      return;
    }

    try {
      const response = await fetch(contactData.formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(form),
      });
      if (!response.ok) throw new Error("Request failed");
      setStatus("sent");
      setForm(EMPTY);
      window.setTimeout(() => setStatus("idle"), 6000);
    } catch {
      setStatus("error");
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contactData.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="section contact">
      <div className="shell">
        <SectionHead {...sectionMeta.contact} />

        <div className="contact__grid">
          {/* --- Left: the invitation --- */}
          <div className="contact__pitch">
            <h3 className="contact__headline" data-reveal>
              {contactData.heading.split("\n").map((line, i) => (
                <span key={i} className={i === 1 ? "accent-em" : undefined}>
                  {line}
                </span>
              ))}
            </h3>

            <p className="contact__blurb" data-reveal>
              {contactData.blurb}
            </p>

            <div className="contact__email" data-reveal>
              <a href={`mailto:${contactData.email}`} className="contact__email-link">
                {contactData.email}
              </a>
              <button
                type="button"
                className="contact__copy"
                onClick={copyEmail}
                aria-label="Copy email address"
              >
                {copied ? <FiCheck /> : <FiCopy />}
                <span className="label">{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>

            <dl className="contact__details" data-reveal>
              <div>
                <dt className="label">Phone</dt>
                <dd>
                  <a className="link-sweep" href={`tel:${contactData.phoneHref}`}>
                    {contactData.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="label">Based in</dt>
                <dd>{contactData.location}</dd>
              </div>
              <div>
                <dt className="label">Response</dt>
                <dd>{contactData.responseTime}</dd>
              </div>
            </dl>

            <ul className="contact__socials" data-reveal>
              {socials
                .filter((social) => social.id !== "email")
                .map((social) => (
                  <li key={social.id}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact__social"
                    >
                      <span className="contact__social-name">{social.name}</span>
                      <span className="contact__social-handle label">
                        {social.handle}
                      </span>
                      <FiArrowUpRight className="contact__social-arrow" />
                    </a>
                  </li>
                ))}
            </ul>
          </div>

          {/* --- Right: the form --- */}
          <form className="form" onSubmit={handleSubmit} noValidate data-reveal>
            <div className="form__head">
              <span className="label">Send a message</span>
              <span className="label form__req">* required</span>
            </div>

            <div className="form__row">
              <label htmlFor="name" className="form__label label">
                Name *
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={form.name}
                onChange={update}
                placeholder="Who's writing?"
                className={`form__input${errors.name ? " has-error" : ""}`}
                autoComplete="name"
              />
              {errors.name && <span className="form__error label">{errors.name}</span>}
            </div>

            <div className="form__row">
              <label htmlFor="email" className="form__label label">
                Email *
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={update}
                placeholder="you@company.com"
                className={`form__input${errors.email ? " has-error" : ""}`}
                autoComplete="email"
              />
              {errors.email && (
                <span className="form__error label">{errors.email}</span>
              )}
            </div>

            <div className="form__row">
              <label htmlFor="subject" className="form__label label">
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={update}
                placeholder="Role, project, or just hello"
                className="form__input"
              />
            </div>

            <div className="form__row">
              <label htmlFor="message" className="form__label label">
                Message *
              </label>
              <textarea
                id="message"
                name="message"
                rows="5"
                value={form.message}
                onChange={update}
                placeholder="Tell me what you're building…"
                className={`form__input form__textarea${
                  errors.message ? " has-error" : ""
                }`}
              />
              {errors.message && (
                <span className="form__error label">{errors.message}</span>
              )}
            </div>

            <button type="submit" className="btn form__submit" disabled={status === "sending"}>
              <span>{status === "sending" ? "Sending…" : "Send message"}</span>
              <FiSend className="btn__arrow" />
            </button>

            {status === "sent" && (
              <p className="form__note form__note--ok label">
                <FiCheck /> Thanks — your mail client should be open. I'll reply soon.
              </p>
            )}
            {status === "error" && (
              <p className="form__note form__note--bad label">
                Something broke. Email me directly at {contactData.email}.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
