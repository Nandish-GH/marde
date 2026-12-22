"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { site } from "../../lib/site-config";
import { Kicker, Arrow } from "./primitives";
import s from "./contact.module.css";

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const confirmation = useRef<HTMLHeadingElement>(null);
  const sending = useRef(false);
  useEffect(() => {
    if (status === "sent") confirmation.current?.focus();
  }, [status]);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (sending.current) return;
    const data = new FormData(form);
    for (const key of ["name", "email", "message"]) {
      const field = form.elements.namedItem(key) as HTMLInputElement | HTMLTextAreaElement;
      const value = field.value.trim();
      field.setCustomValidity(
        value
          ? ""
          : key === "message"
            ? "Enter a message for the team."
            : key === "name"
              ? "Enter your name."
              : "Enter your email address.",
      );
      data.set(key, value);
    }
    if (!form.reportValidity()) return;
    sending.current = true;
    setStatus("sending");
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 30_000);
    try {
      const response = await fetch(`https://formspree.io/f/${site.formspreeFormId}`, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
        signal: controller.signal,
      });
      if (!response.ok) throw new Error("Submission failed");
      setStatus("sent");
    } catch {
      setStatus("error");
    } finally {
      sending.current = false;
      window.clearTimeout(timeout);
    }
  }
  return (
    <div className={s.contact}>
      <div className={s.intro} data-reveal="hero">
        <Kicker>Contact MARDE</Kicker>
        <h1>
          The next step starts
          <br />
          <span>with a conversation.</span>
        </h1>
        <p>
          We’re developing the system with real-world response workflows in mind. Bring your questions,
          experience, or perspective.
        </p>
        <a href={`mailto:${site.email}`}>
          {site.email}
          <Arrow diagonal />
        </a>
        <div className={s.note}>
          <span>NEW JERSEY, USA</span>
          <p>
            Pre-seed. Pre-prototype.
            <br />
            Open to the people who can help us build responsibly.
          </p>
          <p className={s.safety}>
            This form is not monitored for emergencies. Do not send patient records, medical details or
            dispatch credentials.
          </p>
          <details className={s.context}>
            <summary>
              Before you reach out
              <Arrow />
            </summary>
            <p>
              We welcome institutional requirements, research, engineering, investment and advising
              inquiries, initially focused on New Jersey and the Northeast United States. Air, Ground and
              Nexus are in development; a conversation does not reserve a deployed system or enroll your
              organization in a pilot. Describe your role, organization and the workflow you would like
              to explore.
            </p>
          </details>
        </div>
      </div>
      {status === "sent" ? (
        <div className={s.success} role="status">
          <span>MESSAGE RECEIVED</span>
          <h2 ref={confirmation} tabIndex={-1}>
            Thank you for reaching out.
          </h2>
          <p>
            Your message has been submitted to MARDE. The team will respond using the email address you
            provided.
          </p>
          <button type="button" onClick={() => setStatus("idle")}>
            Send another message
            <Arrow />
          </button>
        </div>
      ) : (
        <form
          className={s.form}
          onSubmit={submit}
          onInput={(event) => {
            const field = event.target;
            if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement)
              field.setCustomValidity("");
          }}
          action={`https://formspree.io/f/${site.formspreeFormId}`}
          method="post"
        >
          <label>
            I&apos;m contacting MARDE about
            <select name="inquiry_type" required defaultValue="EMS / Public Safety">
              <option>EMS / Public Safety</option>
              <option>Investment / Advising</option>
              <option>Engineering / Research</option>
              <option>General</option>
            </select>
          </label>
          <div className={s.row}>
            <label>
              Name
              <input name="name" autoComplete="name" required maxLength={120} />
            </label>
            <label>
              Organization <span>(optional)</span>
              <input name="organization" autoComplete="organization" maxLength={160} />
            </label>
          </div>
          <label>
            Email
            <input name="email" type="email" autoComplete="email" required maxLength={254} />
          </label>
          <label>
            What would you like to discuss?
            <textarea name="message" rows={5} required maxLength={5000} />
          </label>
          <input
            type="text"
            name="_gotcha"
            className={s.honeypot}
            tabIndex={-1}
            aria-hidden="true"
            autoComplete="off"
          />
          <input type="hidden" name="_subject" value="MARDE website inquiry" />
          <p className={s.privacy}>
            Your message is processed through Formspree. <Link href="/privacy/">Privacy policy</Link>
          </p>
          <button type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Send message"}
            <Arrow />
          </button>
          <p
            className={status === "error" ? s.error : "sr-only"}
            role={status === "error" ? "alert" : "status"}
          >
            {status === "error"
              ? "Your message could not be sent. Your entries are still here. Please try again, or email " +
                site.email +
                "."
              : status === "sending"
                ? "Sending your message."
                : ""}
          </p>
        </form>
      )}
    </div>
  );
}
