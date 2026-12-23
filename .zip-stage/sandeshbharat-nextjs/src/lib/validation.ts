/** Shared by the contact form (browser) and the API route (server). */
export function validateEnquiry(raw: unknown) {
  const input = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const read = (key: string) => (typeof input[key] === "string" ? (input[key] as string).trim() : "");

  const name = read("name");
  const email = read("email");
  const phone = read("phone");
  const interest = read("interest").slice(0, 100);
  const message = read("message");
  const errors: Record<string, string> = {};

  if (name.length < 2) errors.name = "Please enter your name.";
  else if (name.length > 80) errors.name = "That name is too long.";

  if (!email) errors.email = "Email is required.";
  else if (email.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errors.email = "Enter a valid email address.";

  if (phone && !/^\+?[0-9 ()-]{7,18}$/.test(phone)) errors.phone = "Enter a valid phone number.";

  if (message.length < 5) errors.message = "Please tell us a little more.";
  else if (message.length > 3000) errors.message = "Please keep it under 3,000 characters.";

  return {
    ok: Object.keys(errors).length === 0,
    spam: read("website") !== "",
    errors,
    data: { name, email, message, phone: phone || null, interest: interest || null },
  };
}
