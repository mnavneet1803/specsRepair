import "server-only";

function requireEnv(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

function optionalEnv(name: string): string | undefined {
  const value = process.env[name]?.trim();
  return value || undefined;
}

export function getSmtpConfig() {
  const port = Number(requireEnv("SMTP_PORT"));
  if (!Number.isFinite(port) || port <= 0) {
    throw new Error("SMTP_PORT must be a valid port number.");
  }

  const secure =
    optionalEnv("SMTP_SECURE") === "true" || port === 465;

  return {
    host: requireEnv("SMTP_HOST"),
    port,
    secure,
    auth: {
      user: requireEnv("SMTP_USER"),
      pass: requireEnv("SMTP_PASS"),
    },
  };
}

export function getBusinessEmail(): string {
  return requireEnv("BUSINESS_EMAIL");
}

export function getMailFromAddress(): string {
  return optionalEnv("SMTP_FROM") ?? requireEnv("SMTP_USER");
}

export function getSiteName(): string {
  return optionalEnv("SITE_NAME") ?? "Edmonton Eyeglass Repair";
}
