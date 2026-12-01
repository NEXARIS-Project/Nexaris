import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Aviso de privacidad",
  description: "Borrador de revisión del aviso de privacidad de NEXARIS.",
};
export default function PrivacyPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-heading">
          <span className="eyebrow">INFORMACIÓN Y DATOS</span>
          <div>
            <h1>
              Aviso de
              <br />
              <span className="outline-word">privacidad.</span>
            </h1>
            <p>
              Plantilla de trabajo pendiente de revisión legal y de completar
              con datos de la compañía antes de recibir solicitudes en un sitio
              público.
            </p>
          </div>
        </div>
      </section>
      <section className="page-content">
        <div className="container privacy-layout">
          <div className="review-notice">
            <strong>Borrador informativo, no asesoría legal.</strong> Faltan la
            identidad legal, jurisdicción, domicilio y canal oficial de
            privacidad de la compañía. Este contenido debe revisarse y
            completarse por las personas fundadoras y asesoría legal antes de
            producción.
          </div>
          <h2>Datos que puede recoger el formulario</h2>
          <p>
            El formulario solicita nombre, correo electrónico, empresa opcional,
            tipo de proyecto, rango presupuestario opcional y descripción.
            También registra la fecha de creación, un estado interno de
            seguimiento y la aceptación del aviso.
          </p>
          <h2>Finalidad y almacenamiento</h2>
          <p>
            En esta versión local, los datos se guardan en la base de datos
            local del proyecto para permitir revisar y responder solicitudes. No
            se envían correos automáticos, no se comparten con terceros y no
            existe todavía un proceso de retención configurado para un entorno
            público.
          </p>
          <h2>Decisiones pendientes</h2>
          <p>
            Antes de publicar, definir la entidad responsable, base jurídica
            aplicable, jurisdicción, plazo de conservación, proceso para atender
            solicitudes de acceso o eliminación, medidas y proveedores, contacto
            de privacidad y texto legal aprobado.
          </p>
          <h2>Solicitudes de privacidad</h2>
          <p>
            Se añadirá un canal de contacto cuando las personas fundadoras
            faciliten y aprueben una dirección oficial. No se inventa ni publica
            aquí información de contacto.
          </p>
        </div>
      </section>
    </>
  );
}
