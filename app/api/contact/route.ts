import nodemailer from "nodemailer";
import { SITE_CONFIG } from "@/data/portfolio";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  inquiryType?: unknown;
  message?: unknown;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function stripLineBreaks(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export async function POST(request: Request) {
  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return Response.json({ error: "Invalid request payload." }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const inquiryType =
    typeof body.inquiryType === "string" && body.inquiryType.trim()
      ? body.inquiryType.trim()
      : "General Inquiry";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || !email || !message) {
    return Response.json(
      { error: "Please fill in your name, email, and message." },
      { status: 400 }
    );
  }

  if (name.length > 120 || email.length > 254 || message.length > 5000) {
    return Response.json(
      { error: "One or more fields exceed the allowed length." },
      { status: 400 }
    );
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    return Response.json(
      { error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  const gmailUser = process.env.GMAIL_USER?.trim() ?? "";
  const gmailAppPassword =
    process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "") ?? "";
  const toEmail =
    process.env.CONTACT_TO_EMAIL?.trim() || SITE_CONFIG.email;

  if (!gmailUser || !gmailAppPassword) {
    return Response.json(
      {
        error:
          "Email delivery is not configured on the server yet. Please email directly.",
      },
      { status: 500 }
    );
  }

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
      user: gmailUser,
      pass: gmailAppPassword,
    },
  });

  const safeSubjectName = stripLineBreaks(name);
  const safeSubjectType = stripLineBreaks(inquiryType);

  try {
    await transporter.sendMail({
      from: `"Portfolio Contact" <${gmailUser}>`,
      to: toEmail,
      replyTo: email,
      subject: `[Portfolio] ${safeSubjectType} from ${safeSubjectName}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Inquiry Type: ${inquiryType}`,
        "",
        "Message:",
        message,
      ].join("\n"),
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111;">
          <h2 style="margin-bottom: 12px;">New Portfolio Message</h2>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          <p><strong>Inquiry Type:</strong> ${escapeHtml(inquiryType)}</p>
          <hr style="border: none; border-top: 1px solid #e5e5e5; margin: 16px 0;" />
          <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
        </div>
      `,
    });

    return Response.json({ ok: true });
  } catch (err) {
    const smtpErr = err as { code?: string; responseCode?: number; message?: string };
    console.error("Failed to send contact email:", {
      code: smtpErr?.code,
      responseCode: smtpErr?.responseCode,
      message: smtpErr?.message,
    });

    const isAuthError =
      smtpErr?.code === "EAUTH" || smtpErr?.responseCode === 535;
    return Response.json(
      {
        error: isAuthError
          ? "Email authentication failed — verify GMAIL_USER and your 16-character Google App Password in Vercel."
          : "Could not send your message right now. Please try again later.",
      },
      { status: 500 }
    );
  }
}
