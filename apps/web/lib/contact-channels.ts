export type ContactChannelInput = {
  email?: string;
  phone?: string;
  whatsappNumber?: string;
};

export function normalizeContactChannels({
  email: rawEmail,
  phone: rawPhone,
  whatsappNumber: rawWhatsapp,
}: ContactChannelInput) {
  const candidateEmail = rawEmail?.trim() ?? "";
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(candidateEmail)
    ? candidateEmail
    : "";

  const candidatePhone = rawPhone?.trim() ?? "";
  const phoneDigits = candidatePhone.replace(/\D/g, "");
  const phoneAllowedCharacters = /^[+\d\s().-]+$/.test(candidatePhone);
  const phoneHasLeadingPlus =
    !candidatePhone.includes("+") ||
    (candidatePhone.startsWith("+") && candidatePhone.indexOf("+", 1) === -1);
  const phone =
    phoneAllowedCharacters &&
    phoneHasLeadingPlus &&
    phoneDigits.length >= 7 &&
    phoneDigits.length <= 15
      ? {
          display: candidatePhone,
          href: `tel:${candidatePhone.startsWith("+") ? "+" : ""}${phoneDigits}`,
        }
      : null;

  const whatsappNumber = (rawWhatsapp ?? "").replace(/\D/g, "");
  const whatsapp =
    whatsappNumber.length >= 8 && whatsappNumber.length <= 15
      ? whatsappNumber
      : "";

  return { email, phone, whatsapp };
}
