import "server-only";

import nodemailer from "nodemailer";
import type SMTPTransport from "nodemailer/lib/smtp-transport";
import {
  getBusinessEmail,
  getMailFromAddress,
  getSiteName,
  getSmtpConfig,
} from "@/lib/env";

export interface RepairRequestEmailInput {
  name: string;
  phone: string;
  email: string;
  repairDescription: string;
  image: File;
}

let transporter: nodemailer.Transporter<SMTPTransport.SentMessageInfo> | null =
  null;

function getTransporter() {
  if (!transporter) {
    transporter = nodemailer.createTransport(getSmtpConfig());
  }
  return transporter;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function sanitizeFilename(filename: string): string {
  const baseName = filename.split(/[/\\]/).pop() ?? "repair-photo.jpg";
  const cleaned = baseName.replace(/[^\w.\-() ]+/g, "_").trim();
  return cleaned.length > 0 ? cleaned.slice(0, 120) : "repair-photo.jpg";
}

function buildPlainText(input: RepairRequestEmailInput): string {
  return [
    "New repair request received",
    "",
    `Name: ${input.name}`,
    `Phone: ${input.phone}`,
    `Email: ${input.email}`,
    "",
    "Repair description:",
    input.repairDescription,
    "",
    "A photo of the damaged eyewear is attached to this email.",
  ].join("\n");
}

function buildHtml(input: RepairRequestEmailInput): string {
  const siteName = getSiteName();

  return `
    <!DOCTYPE html>
    <html lang="en">
      <body style="font-family: Arial, sans-serif; line-height: 1.6; color: #111827;">
        <h2 style="margin-bottom: 8px;">New Repair Request — ${escapeHtml(siteName)}</h2>
        <p style="margin-top: 0; color: #4b5563;">A customer submitted a repair request through your website.</p>
        <table style="border-collapse: collapse; width: 100%; max-width: 640px;">
          <tr>
            <td style="padding: 8px 12px; font-weight: bold; border: 1px solid #e5e7eb;">Name</td>
            <td style="padding: 8px 12px; border: 1px solid #e5e7eb;">${escapeHtml(input.name)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 12px; font-weight: bold; border: 1px solid #e5e7eb;">Phone</td>
            <td style="padding: 8px 12px; border: 1px solid #e5e7eb;">${escapeHtml(input.phone)}</td>
          </tr>
          <tr>
            <td style="padding: 8px 12px; font-weight: bold; border: 1px solid #e5e7eb;">Email</td>
            <td style="padding: 8px 12px; border: 1px solid #e5e7eb;">${escapeHtml(input.email)}</td>
          </tr>
        </table>
        <h3 style="margin-top: 24px; margin-bottom: 8px;">Repair Description</h3>
        <p style="white-space: pre-wrap; background: #f9fafb; padding: 12px; border: 1px solid #e5e7eb; border-radius: 8px;">
          ${escapeHtml(input.repairDescription)}
        </p>
        <p style="margin-top: 24px; color: #4b5563;">The uploaded eyewear photo is attached to this email.</p>
      </body>
    </html>
  `.trim();
}

export async function sendRepairRequestEmail(
  input: RepairRequestEmailInput
): Promise<void> {
  const imageBuffer = Buffer.from(await input.image.arrayBuffer());
  const filename = sanitizeFilename(input.image.name);

  await getTransporter().sendMail({
    from: {
      name: getSiteName(),
      address: getMailFromAddress(),
    },
    to: getBusinessEmail(),
    replyTo: {
      name: input.name,
      address: input.email,
    },
    subject: `New Repair Request — ${input.name}`,
    text: buildPlainText(input),
    html: buildHtml(input),
    attachments: [
      {
        filename,
        content: imageBuffer,
        contentType: input.image.type,
      },
    ],
  });
}

export async function verifyEmailConfiguration(): Promise<void> {
  await getTransporter().verify();
}
