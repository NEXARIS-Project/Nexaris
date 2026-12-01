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
        <span className="eyebrow">CONTACTO DIRECTO</span>
        <h2 id="contact-channels-title">
          Hablemos por el canal que prefieras.
        </h2>
      </div>
      <div className="contact-channel-list">
        {email && (
          <a className="contact-channel" href={"mailto:" + email}>
            <span className="contact-channel-type">CORREO ELECTRÓNICO</span>
            <strong>{email}</strong>
            <span className="contact-channel-action">Escríbenos ↗</span>
          </a>
        )}
        {phone && (
          <a className="contact-channel" href={phone.href}>
            <span className="contact-channel-type">TELÉFONO</span>
            <strong>{phone.display}</strong>
            <span className="contact-channel-action">Llamar ↗</span>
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
            <strong>Iniciar conversación</strong>
            <span className="contact-channel-action">Abrir WhatsApp ↗</span>
          </a>
        )}
      </div>
    </section>
  );
}
