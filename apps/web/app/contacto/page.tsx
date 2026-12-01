import type { Metadata } from "next";
import { ContactChannels } from "@/components/contact-channels";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Conversemos sobre tu próximo proyecto. Contacta a NEXARIS para construir soluciones digitales, software y automatizaciones.",
};

export default function ContactPage() {
  return (
    <section className="page-content contact-page">
      <div className="container">
        <div className="contact-intro">
          <span className="eyebrow">NEXARIS / HABLEMOS</span>
          <div>
            <h1>
              Toda buena idea
              <br />
              empieza con una
              <em> conversación.</em>
            </h1>
            <p>
              Cuéntanos qué quieres mejorar, crear o transformar. Queremos
              entender el contexto de tu proyecto antes de proponerte una
              solución.
            </p>
          </div>
        </div>
        <ContactChannels />
        <div className="contact-layout contact-form-layout">
          <aside className="contact-aside">
            <span className="eyebrow">EMPECEMOS POR EL RETO</span>
            <h2>
              Cuéntanos lo esencial. Nosotros te ayudamos a ordenar lo demás.
            </h2>
            <p>
              No necesitas llegar con una solución definida. Comparte qué está
              pasando, qué te gustaría conseguir y cualquier detalle que pueda
              ayudarnos a entender el reto.
            </p>
            <div className="contact-assurance">
              <span className="eyebrow">QUÉ SIGUE</span>
              <ol>
                <li>Revisamos la información que compartes.</li>
                <li>Entendemos el alcance y las prioridades.</li>
                <li>Definimos contigo el siguiente paso.</li>
              </ol>
            </div>
            <p className="contact-privacy-note">
              Al enviar tu solicitud, aceptas nuestro{" "}
              <a href="/privacidad">aviso de privacidad</a>.
            </p>
            <p className="contact-privacy-note">
              Esta versión guarda la solicitud en la base de datos conectada a
              este entorno. No se envían correos ni notificaciones automáticas.
            </p>
          </aside>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
