import { NextResponse } from "next/server";
import { SITE_PROFILE } from "@/data/profile";

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const name = (body.name ?? "").trim();
    const email = (body.email ?? "").trim();
    const subject = (body.subject ?? "Portfolio Inquiry").trim();
    const message = (body.message ?? "").trim();

    if (!name || !email || !message) {
      return NextResponse.json(
        { ok: false, error: "Name, email, and message are required." },
        { status: 400 }
      );
    }

    const web3formsKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
    if (web3formsKey) {
      const wfRes = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: web3formsKey,
          name,
          email,
          subject: `[Portfolio] ${subject}`,
          message,
        }),
      });

      if (wfRes.ok) {
        return NextResponse.json({ ok: true, mode: "web3forms" });
      }
    }

    const mailtoUrl = `mailto:${SITE_PROFILE.socials.email}?subject=${encodeURIComponent(
      `[${subject}] from ${name}`
    )}&body=${encodeURIComponent(`${message}\n\nReply to: ${name} <${email}>`)}`;

    return NextResponse.json({
      ok: true,
      mode: "mailto",
      mailtoUrl,
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
