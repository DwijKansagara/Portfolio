"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Mail, Send, Sparkles } from "lucide-react";
import { SITE_PROFILE } from "@/data/profile";
import { ProceduralCanvasArt } from "./motion/ProceduralCanvasArt";
import { EDITORIAL_EASE } from "./MotionPrimitives";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Collaboration / Project Inquiry");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "sent" | "mailto" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");
  const [burstKey, setBurstKey] = useState(0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        mode?: "web3forms" | "mailto";
        mailtoUrl?: string;
        error?: string;
      };

      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error ?? "Please check all fields and try again.");
        return;
      }

      if (data.mode === "mailto" && data.mailtoUrl) {
        setStatus("mailto");
        setFeedback(
          `Opening your mail client to send directly to ${SITE_PROFILE.socials.email}.`
        );
        window.location.href = data.mailtoUrl;
      } else {
        setStatus("sent");
        setBurstKey((k) => k + 1);
        setFeedback("Message sent! I will reply soon.");
        setName("");
        setEmail("");
        setMessage("");
      }
    } catch {
      const mailto = `mailto:${SITE_PROFILE.socials.email}?subject=${encodeURIComponent(
        `[${subject}] from ${name}`
      )}&body=${encodeURIComponent(`${message}\n\nReply to: ${email}`)}`;
      setStatus("mailto");
      setFeedback(
        `Prepared your email draft for ${SITE_PROFILE.socials.email}.`
      );
      window.location.href = mailto;
    }
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
      className="space-y-5 rounded-3xl border border-border bg-card p-6 sm:p-8"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label
            htmlFor="contact-name"
            className="block font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground"
          >
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary"
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="contact-email"
            className="block font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground"
          >
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="contact-subject"
          className="block font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground"
        >
          Subject / Project Type
        </label>
        <select
          id="contact-subject"
          name="subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary"
        >
          <option value="Collaboration / Project Inquiry">
            Collaboration / Project Inquiry
          </option>
          <option value="Full-Stack & 3D Web Build">
            Full-Stack &amp; 3D Web Build
          </option>
          <option value="AI Agent / Automation">AI Agent / Automation</option>
          <option value="Robotics / Competition">Robotics / Competition</option>
          <option value="Just Saying Hello">Just Saying Hello</option>
        </select>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="contact-message"
          className="block font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell me what you're building or collaborating on..."
          className="w-full resize-y rounded-xl border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60"
          >
            <Send className="h-4 w-4" />
            <span>{status === "submitting" ? "Sending..." : "Send message"}</span>
          </button>

          <button
            type="button"
            onClick={() => setBurstKey((k) => k + 1)}
            className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-3 text-xs font-medium text-foreground transition-colors hover:border-primary/60"
          >
            <Sparkles className="h-3.5 w-3.5 text-primary" />
            <span>Celebrate / Fireworks</span>
          </button>
        </div>

        <a
          href={`mailto:${SITE_PROFILE.socials.email}`}
          className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          <Mail className="h-3.5 w-3.5" />
          <span>{SITE_PROFILE.socials.email}</span>
        </a>
      </div>
      <ProceduralCanvasArt burstKey={burstKey} />

      {feedback && (
        <div
          role="status"
          className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-xs ${
            status === "error"
              ? "border-red-500/40 bg-red-500/10 text-red-400"
              : "border-emerald-500/40 bg-emerald-500/10 text-emerald-400"
          }`}
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{feedback}</span>
        </div>
      )}
    </motion.form>
  );
}
