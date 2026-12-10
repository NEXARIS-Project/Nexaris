import { normalizeContactChannels } from "@/lib/contact-channels";

export function ContactChannels() {
  const { email, phone, whatsapp } = normalizeContactChannels({
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL,
    phone: process.env.NEXT_PUBLIC_CONTACT_PHONE,
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER,
  });

  if (!email && !phone && !whatsapp) return null;

  return (
    <section
      className="contact-channels"
      aria-labelledby="contact-channels-title"
    >
      <div>
        <span className="eyebrow">DIRECT CONTACT</span>
        <h2 id="contact-channels-title">
          Let's talk through your preferred channel.
        </h2>
      </div>
      <div className="contact-channel-list">
        {email && (
          <a className="contact-channel" href={"mailto:" + email}>
            <span className="contact-channel-type">EMAIL</span>
            <strong>{email}</strong>
            <span className="contact-channel-action">Email us ↗</span>
          </a>
        )}
        {phone && (
          <a className="contact-channel" href={phone.href}>
            <span className="contact-channel-type">PHONE</span>
            <strong>{phone.display}</strong>
            <span className="contact-channel-action">Call ↗</span>
          </a>
        )}
        {whatsapp && (
          <a
            className="contact-channel"
            href={`https://wa.me/${whatsapp}`}
            target="_blank"
            rel="noreferrer"
          >
            <span className="contact-channel-type">WHATSAPP</span>
            <strong>Start a conversation</strong>
            <span className="contact-channel-action">Open WhatsApp ↗</span>
          </a>
        )}
      </div>
    </section>
  );
}
