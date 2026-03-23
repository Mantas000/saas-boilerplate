import { Resend } from "resend";

export const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendWelcomeEmail(email: string, name: string) {
  const appUrl = process.env.NEXT_PUBLIC_APP_URL;
  await resend.emails.send({
    from: process.env.EMAIL_FROM!,
    to: email,
    subject: "Welcome to YourApp!",
    html: `
      <h2>Welcome, ${name}!</h2>
      <p>Thanks for signing up. We're excited to have you on board.</p>
      <a href="${appUrl}/dashboard" style="background:#000;color:#fff;padding:12px 24px;border-radius:6px;text-decoration:none;display:inline-block;margin-top:16px">
        Go to Dashboard
      </a>
    `,
  });
}
